<?php

namespace App\Http\Controllers;

use App\Models\Server;
use Illuminate\Http\Request;

class ServerController extends Controller
{
    public function index()
    {
        return Server::all();
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string']);
        return Server::create($request->all());
    }
}