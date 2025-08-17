<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTypesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (Schema::hasTable('payment_types')) { return; }
        Schema::create('payment_types', function (Blueprint $table) {
            $table->increments('id');
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        // Pre-populate with PayPal, Payoneer, and Crypto
        DB::table('payment_types')->insert([
            ['name' => 'PayPal', 'slug' => 'paypal', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Payoneer', 'slug' => 'payoneer', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Crypto', 'slug' => 'crypto', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('payment_types');
    }
}
