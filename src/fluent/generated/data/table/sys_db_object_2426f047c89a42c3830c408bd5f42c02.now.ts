import {
    Table,
    DecimalColumn,
    DateColumn,
    StringColumn,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
} from '@servicenow/sdk/core'

export const x_1813343_it_ass_0_software_license = Table({
    accessibleFrom: 'package_private',
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    audit: true,
    autoNumber: {
        numberOfDigits: 6,
        prefix: 'SWL',
    },
    display: 'name',
    label: 'Software License',
    name: 'x_1813343_it_ass_0_software_license',
    schema: {
        cost: DecimalColumn({
            label: 'Cost',
        }),
        expiry_date: DateColumn({
            label: 'Expiry Date',
        }),
        license_key: StringColumn({
            label: 'License Key',
            maxLength: 255,
        }),
        license_type: ChoiceColumn({
            dropdown: 'dropdown_with_none',
            label: 'License Type',
        }),
        name: StringColumn({
            label: 'Software Name',
            mandatory: true,
            maxLength: 200,
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 4000,
        }),
        publisher: StringColumn({
            label: 'Publisher',
            maxLength: 150,
        }),
        purchase_date: DateColumn({
            label: 'Purchase Date',
        }),
        seats_used: IntegerColumn({
            default: '0',
            label: 'Seats Used',
        }),
        seats: IntegerColumn({
            default: '1',
            label: 'Total Seats',
        }),
        status: ChoiceColumn({
            default: 'active',
            dropdown: 'dropdown_without_none',
            label: 'Status',
        }),
        vendor: ReferenceColumn({
            label: 'Vendor',
            referenceTable: 'x_1813343_it_ass_0_vendor_contact',
        }),
        version: StringColumn({
            label: 'Version',
        }),
    },
})
