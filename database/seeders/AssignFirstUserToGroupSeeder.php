<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Group;

class AssignFirstUserToGroupSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Get the first user
        $firstUser = User::orderBy('id', 'asc')->first();
        
        // Get Group 1
        $group1 = Group::where('slug', 'group-1')->first();
        
        if ($firstUser && $group1) {
            $firstUser->update(['group_id' => $group1->id]);
            $this->command->info("First user ({$firstUser->email}) assigned to Group 1");
        } else {
            $this->command->warn("Could not assign first user to Group 1. User or Group not found.");
        }
    }
}
