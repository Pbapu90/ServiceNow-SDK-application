import { Role } from '@servicenow/sdk/core'

Role({
    name: 'x_1813343_it_ass_0.asset_manager',
    description:
        'Full CRUD access to all IT Asset Tracking tables. Asset managers can create, read, update, and delete hardware assets, software licenses, and vendor contacts.',
    containsRoles: ['x_1813343_it_ass_0.viewer'],
})
