<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateGroupsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (Schema::hasTable('groups')) { return; }
        Schema::create('groups', function (Blueprint $table) {
            $table->increments('id');
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        // Pre-populate with groups 1-4
        DB::table('groups')->insert([
            ['name' => 'Group 1', 'slug' => 'group-1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Group 2', 'slug' => 'group-2', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Group 3', 'slug' => 'group-3', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Group 4', 'slug' => 'group-4', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('groups');
    }
}
