<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Models\Group;

class AssignFirstUserToGroup extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'user:assign-first-to-group {group=group-1}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Assign the first user to a specific group';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $groupSlug = $this->argument('group');
        
        // Get the first user
        $firstUser = User::orderBy('id', 'asc')->first();
        
        if (!$firstUser) {
            $this->error('No users found in the database.');
            return 1;
        }
        
        // Get the specified group
        $group = Group::where('slug', $groupSlug)->first();
        
        if (!$group) {
            $this->error("Group with slug '{$groupSlug}' not found.");
            return 1;
        }
        
        // Update the user's group
        $firstUser->update(['group_id' => $group->id]);
        
        $this->info("Successfully assigned user '{$firstUser->email}' to '{$group->name}'");
        
        return 0;
    }
}
