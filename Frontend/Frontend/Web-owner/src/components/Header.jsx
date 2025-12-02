import React, { useState } from 'react';

export default function Header () {
  return (
    <header className="flex items-center justify-between p-4 shadow-md bg-green-600 text-white w-full">
        <div>
            <h2 className="text-2xl font-semibold">Food Paradise: Owner</h2>
        </div>
            <div className="flex items-center space-x-4">
                <div className="text-right">
                    <div className="flex items-center space-x-3 cursor-pointer">Owner Username</div>
                </div>
                <div className="h-10 w-10 bg-green-800 rounded-full flex items-center justify-center font-bold">
                    OU
                </div>
            </div>
    </header>
  );
}