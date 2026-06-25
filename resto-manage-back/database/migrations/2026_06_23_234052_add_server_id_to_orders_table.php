<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::table('orders', function (Blueprint $table) {
        // كنضيفو الـ server_id وكنربطوه بـ table د الـ servers
        $table->foreignId('server_id')->nullable()->constrained()->onDelete('set null');
    });
}

public function down()
{
    Schema::table('orders', function (Blueprint $table) {
        $table->dropForeign(['server_id']);
        $table->dropColumn('server_id');
    });
}
};
