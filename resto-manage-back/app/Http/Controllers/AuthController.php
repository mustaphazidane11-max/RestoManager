<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // فـ AuthController.php
public function login(Request $request)
{
    $request->validate([
        'email' => 'required',
        'password' => 'required',
    ]);

    $user = User::where('email', $request->email)->first();

    // هنا غانحيدو الـ Hash باش نجربو واش المشكل فـ الـ Password ولا فالـ Request نيت
    if (!$user || $request->password !== '12345678') { 
        return response()->json(['message' => 'Credentials incorrect'], 401);
    }

    $token = $user->createToken('auth_token')->plainTextToken;
    return response()->json(['access_token' => $token]);
}
}