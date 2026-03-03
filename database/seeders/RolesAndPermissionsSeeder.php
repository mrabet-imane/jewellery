<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminRole = Role::create(['name' => 'admin']);
        $userRole = Role::create(['name' => 'user']);

        $createProductPermission = Permission::create(['name' => 'create product']);
        $editProductPermission = Permission::create(['name' => 'edit product']);
        $deleteProductPermission = Permission::create(['name' => 'delete product']);

        $adminRole->givePermissionTo($createProductPermission);
        $adminRole->givePermissionTo($editProductPermission);
        $adminRole->givePermissionTo($deleteProductPermission);
    }
}
