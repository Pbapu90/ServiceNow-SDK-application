import { Table, StringColumn, EmailColumn, UrlColumn } from '@servicenow/sdk/core'

export const x_1813343_it_ass_0_vendor_contact = Table({
    accessibleFrom: 'package_private',
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    autoNumber: {
        numberOfDigits: 5,
        prefix: 'VND',
    },
    display: 'company_name',
    label: 'Vendor Contact',
    name: 'x_1813343_it_ass_0_vendor_contact',
    schema: {
        address: StringColumn({
            label: 'Address',
            maxLength: 500,
        }),
        company_name: StringColumn({
            label: 'Company Name',
            mandatory: true,
            maxLength: 200,
        }),
        contact_name: StringColumn({
            label: 'Contact Name',
            maxLength: 150,
        }),
        email: EmailColumn({
            label: 'Email',
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 4000,
        }),
        phone: StringColumn({
            label: 'Phone',
        }),
        website: UrlColumn({
            label: 'Website',
        }),
    },
})
