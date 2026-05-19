import { Table, StringColumn, ReferenceColumn, ChoiceColumn, DecimalColumn, DateColumn } from '@servicenow/sdk/core'

export const x_1813343_it_ass_0_hardware_asset = Table({
    accessibleFrom: 'package_private',
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    audit: true,
    autoNumber: {
        numberOfDigits: 6,
        prefix: 'HWA',
    },
    display: 'asset_tag',
    label: 'Hardware Asset',
    name: 'x_1813343_it_ass_0_hardware_asset',
    schema: {
        asset_tag: StringColumn({
            label: 'Asset Tag',
            mandatory: true,
        }),
        assigned_to: ReferenceColumn({
            label: 'Assigned To',
            referenceTable: 'sys_user',
        }),
        category: ChoiceColumn({
            dropdown: 'dropdown_with_none',
            label: 'Category',
        }),
        location: StringColumn({
            label: 'Location',
            maxLength: 200,
        }),
        manufacturer: StringColumn({
            label: 'Manufacturer',
            maxLength: 100,
        }),
        model: StringColumn({
            label: 'Model',
            maxLength: 100,
        }),
        name: StringColumn({
            label: 'Name',
            mandatory: true,
            maxLength: 200,
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 4000,
        }),
        purchase_cost: DecimalColumn({
            label: 'Purchase Cost',
        }),
        purchase_date: DateColumn({
            label: 'Purchase Date',
        }),
        serial_number: StringColumn({
            label: 'Serial Number',
            maxLength: 100,
        }),
        status: ChoiceColumn({
            default: 'available',
            dropdown: 'dropdown_without_none',
            label: 'Status',
        }),
        vendor: ReferenceColumn({
            label: 'Vendor',
            referenceTable: 'x_1813343_it_ass_0_vendor_contact',
        }),
        warranty_expiry: DateColumn({
            label: 'Warranty Expiry',
        }),
    },
})
