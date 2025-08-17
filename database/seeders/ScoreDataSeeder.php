<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Group;
use App\Models\PaymentType;
use App\Models\Amount;
use Carbon\Carbon;

class ScoreDataSeeder extends Seeder
{
    public function run()
    {
        // Create groups if they don't exist
        $groups = [];
        for ($i = 1; $i <= 4; $i++) {
            $groups[] = Group::firstOrCreate(
                ['slug' => "group-{$i}"],
                ['name' => "Group {$i}"]
            );
        }

        // Create payment types if they don't exist
        $paymentTypes = [];
        $types = ['PayPal', 'Payoneer', 'Crypto'];
        foreach ($types as $type) {
            $paymentTypes[] = PaymentType::firstOrCreate(
                ['slug' => strtolower($type)],
                ['name' => $type]
            );
        }

        // Get or create some users and assign them to groups
        $users = User::whereNotNull('group_id')->take(5)->get();
        
        if ($users->isEmpty()) {
            // Create some sample users if none exist
            $userData = [
                ['first_name' => 'John', 'last_name' => 'Doe', 'email' => 'john@example.com', 'group_id' => 1],
                ['first_name' => 'Jane', 'last_name' => 'Smith', 'email' => 'jane@example.com', 'group_id' => 2],
                ['first_name' => 'Bob', 'last_name' => 'Johnson', 'email' => 'bob@example.com', 'group_id' => 1],
                ['first_name' => 'Alice', 'last_name' => 'Brown', 'email' => 'alice@example.com', 'group_id' => 3],
                ['first_name' => 'Charlie', 'last_name' => 'Wilson', 'email' => 'charlie@example.com', 'group_id' => 2],
            ];

            foreach ($userData as $data) {
                $user = User::firstOrCreate(
                    ['email' => $data['email']],
                    [
                        'first_name' => $data['first_name'],
                        'last_name' => $data['last_name'],
                        'group_id' => $data['group_id'],
                        'password' => bcrypt('password'),
                    ]
                );
                $users->push($user);
            }
        }

        // Create sample amounts for each user
        foreach ($users as $user) {
            // Create amounts for the last 3 months
            for ($i = 0; $i < 3; $i++) {
                $date = Carbon::now()->subMonths($i);
                $amount = rand(100, 2000);
                $plan = ['Basic', 'Premium', 'Pro'][rand(0, 2)];
                $paymentType = $paymentTypes[rand(0, 2)];

                Amount::firstOrCreate([
                    'user_id' => $user->id,
                    'date' => $date,
                    'plan' => $plan,
                    'amount' => $amount,
                    'type_id' => $paymentType->id,
                ]);
            }
        }

        echo "Sample data created successfully!\n";
        echo "Created " . $users->count() . " users with amounts.\n";
    }
}
