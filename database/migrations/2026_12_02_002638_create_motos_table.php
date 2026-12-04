<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('motos', function (Blueprint $table) {
            $table->id();
            $table->string('marca', 50);
            $table->enum('categoria', [
                'Deportivas',
                'Naked',
                'Adventure',
                'Sccoter',
                'Touring',
                'Custom',
                'Urbanas',
                'Off-road',
            ]);
            $table->string('nombre', 100);
            $table->unsignedSmallInteger('cilindraje_cc');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('motos');
    }
};