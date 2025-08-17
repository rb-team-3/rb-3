<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use App\Models\User;
use App\Models\Amount;
use App\Models\PaymentType;
use App\Models\Group;

class ScoreController extends Controller
{
    public function index()
    {
        return $this->summary();
    }

    public function summary(Request $request)
    {
        $filters = $request->only(['name', 'group', 'month']);
        
        if (empty($filters['month'])) {
            $filters['month'] = date('Y-m');
        }
        
        $query = User::with(['role', 'amounts.paymentType', 'group']);
        
        if (!empty($filters['name'])) {
            $query->where(function($q) use ($filters) {
                $q->whereRaw("CONCAT(first_name, ' ', last_name) = ?", [$filters['name']]);
            });
        }
        
        if (!empty($filters['group'])) {
            $query->where('group_id', $filters['group']);
        }
        
        $users = $query->get()->map(function ($user) use ($filters) {
            $amountsQuery = $user->amounts();
            
            if (!empty($filters['month'])) {
                $month = Carbon::parse($filters['month']);
                $amountsQuery->whereYear('date', $month->year)
                            ->whereMonth('date', $month->month);
            }
            
            if (!empty($filters['name'])) {
                $userName = $filters['name'];
                if ($user->first_name . ' ' . $user->last_name !== $userName) {
                    return null;
                }
            }
            
            $monthlyAmount = $amountsQuery->sum('amount');
            $totalAmount = $user->amounts->sum('amount');
            
            $performanceSummary = number_format($totalAmount, 2);
            
            return [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'email' => $user->email,
                'group' => $user->group->name ?? 'No Group',
                'group_id' => $user->group_id,
                'plan' => $user->amounts->first()?->plan ?? 0, // Plan as numeric value
                'performance' => number_format($monthlyAmount, 2), // Total value for selected month
                'performance_summary' => number_format($totalAmount, 2), // Total amount to date
                'total_performance' => number_format($totalAmount, 2), // Total amount to date
                'created_at' => Carbon::parse($user->created_at)->format('M d, Y'),
                'role' => [
                    'name' => $user->role->name ?? 'No Role',
                    'slug' => $user->role->slug ?? 'no-role'
                ]
            ];
        })->filter(); // Remove null values

        // Get all groups for filter
        $groups = Group::all();
        
        // Get users who belong to a group for name filter
        $usersWithGroups = $this->getUsersWithGroups();
        
        // Filter users based on group selection for the name dropdown
        if (!empty($filters['group'])) {
            $usersWithGroups = $usersWithGroups->filter(function($user) use ($filters) {
                return $user['group_id'] == $filters['group'];
            });
        } else {
            // If "All Groups" is selected, show all users
            $usersWithGroups = $this->getUsersWithGroups();
        }

        return Inertia::render('Score/Index', [
            'title' => 'Score',
            'activeTab' => 'summary',
            'breadcrumb_title' => 'Summary',
            'users' => $users,
            'filters' => $filters,
            'groups' => $groups,
            'usersWithGroups' => $usersWithGroups,
            'stats' => [
                'total_users' => $users->count(),
                'average_monthly' => $users->avg(function($user) {
                    return (float) str_replace(',', '', $user['performance']);
                }),
                'total_amount' => $users->sum(function($user) {
                    return (float) str_replace(',', '', $user['performance_summary']);
                }),
                'monthly_average' => $users->avg(function($user) {
                    return (float) str_replace(',', '', $user['performance']);
                }),
            ]
        ]);
    }

    public function transaction(Request $request)
    {
        $filters = $request->only(['name', 'group', 'month']);
        
        // Set current month as default if no month is selected
        if (empty($filters['month'])) {
            $filters['month'] = date('Y-m');
        }
        
        $query = Amount::with(['user', 'paymentType']);
        
        // Apply filters
        if (!empty($filters['name'])) {
            $query->whereHas('user', function($q) use ($filters) {
                $q->whereRaw("CONCAT(first_name, ' ', last_name) = ?", [$filters['name']]);
            });
        }
        
        if (!empty($filters['group'])) {
            $query->whereHas('user', function($q) use ($filters) {
                $q->where('group_id', $filters['group']);
            });
        }
        
        if (!empty($filters['month'])) {
            $month = Carbon::parse($filters['month']);
            $query->whereYear('date', $month->year)
                  ->whereMonth('date', $month->month);
        }
        
        $amounts = $query->orderBy('amounts.date', 'desc')->get()->map(function ($amount) {
            return [
                'id' => $amount->id,
                'name' => $amount->user->first_name . ' ' . $amount->user->last_name,
                'date' => $amount->date->format('M d, Y'),
                'type' => $amount->paymentType->name,
                'amount' => number_format($amount->amount, 2),
                'plan' => $amount->plan,
            ];
        });

        // Get all groups for filter
        $groups = Group::all();
        
        // Get users who belong to a group for name filter
        $usersWithGroups = $this->getUsersWithGroups();
        
        // Filter users based on group selection for the name dropdown
        if (!empty($filters['group'])) {
            $usersWithGroups = $usersWithGroups->filter(function($user) use ($filters) {
                return $user['group_id'] == $filters['group'];
            });
        } else {
            // If "All Groups" is selected, show all users
            $usersWithGroups = $this->getUsersWithGroups();
        }

        return Inertia::render('Score/Index', [
            'title' => 'Score',
            'activeTab' => 'transaction',
            'breadcrumb_title' => 'Transaction',
            'amounts' => $amounts,
            'filters' => $filters,
            'groups' => $groups,
            'usersWithGroups' => $usersWithGroups,
        ]);
    }

    private function getPerformanceSummary($amount)
    {
        if ($amount >= 2000) return 'Excellent';  // Threshold for monthly amounts
        if ($amount >= 1000) return 'Good';       // Threshold for monthly amounts
        if ($amount >= 500) return 'Average';     // Threshold for monthly amounts
        return 'Poor';
    }

    private function getUsersWithGroups()
    {
        return User::whereNotNull('group_id')->with('group')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'group_id' => $user->group_id,
                'group' => [
                    'name' => $user->group->name ?? 'No Group'
                ]
            ];
        });
    }
}
