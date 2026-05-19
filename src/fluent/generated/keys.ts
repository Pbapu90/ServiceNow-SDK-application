import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '11fdbefc87484b2c950c7fedd67846aa': {
                        table: 'sys_security_acl'
                        id: '11fdbefc87484b2c950c7fedd67846aa'
                    }
                    '124852a546434bfa80b3cf7a7013fb23': {
                        table: 'sys_security_acl'
                        id: '124852a546434bfa80b3cf7a7013fb23'
                    }
                    '47dc0365663d4509aceda0997b671812': {
                        table: 'sys_security_acl'
                        id: '47dc0365663d4509aceda0997b671812'
                    }
                    '48751ca2933e41bbaf9389eec4394d57': {
                        table: 'sys_security_acl'
                        id: '48751ca2933e41bbaf9389eec4394d57'
                    }
                    '62f19e2bf05f42cc827020c1d2487f14': {
                        table: 'sys_security_acl'
                        id: '62f19e2bf05f42cc827020c1d2487f14'
                    }
                    '720ec03111a249f1b4bf53af8689b871': {
                        table: 'sys_security_acl'
                        id: '720ec03111a249f1b4bf53af8689b871'
                    }
                    '9105d0f8b47a4791b9546eebde66ea11': {
                        table: 'sys_security_acl'
                        id: '9105d0f8b47a4791b9546eebde66ea11'
                    }
                    '99672bb13bbe4b958ca24c2b974b9068': {
                        table: 'sys_security_acl'
                        id: '99672bb13bbe4b958ca24c2b974b9068'
                    }
                    b7b67601e4df4ccb85d7ce2afaf32916: {
                        table: 'sys_security_acl'
                        id: 'b7b67601e4df4ccb85d7ce2afaf32916'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9f913cbcbf1d490cab042f2c3337191b'
                    }
                    c0ced942118b4784877aabd4146d751d: {
                        table: 'sys_security_acl'
                        id: 'c0ced942118b4784877aabd4146d751d'
                    }
                    d104e84afcbe4773afab0cb3a0efd0c3: {
                        table: 'sys_security_acl'
                        id: 'd104e84afcbe4773afab0cb3a0efd0c3'
                    }
                    ea83b00073834e8ba5c55119ceeca6e8: {
                        table: 'sys_security_acl'
                        id: 'ea83b00073834e8ba5c55119ceeca6e8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '725708812f934cceb6a9f4e07689bc5d'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '07fd2ccfd63b4bd0baeb8aa348b17118'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09aa0d8d1b6f4a178a9d97b417a16603'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            value: 'available'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0b3bf2b2e99c45e9b15ac9a446065984'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'purchase_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0bbefbbd386d489e9ea42b0fa579073f'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'desktop'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c0a30d9a376473095c1125795c349f4'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0ddcaa4ed2ee40f08caaa59285fb5e09'
                        key: {
                            sys_security_acl: '11fdbefc87484b2c950c7fedd67846aa'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0fbdcb0474904b3994e631f43467df42'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            value: 'subscription'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '10a40a6743754d468f52457cce1a45a1'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1106136fc338cf1001f19e377d013114'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1506136fc338cf1001f19e377d013137'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '156d7e63a93d45ae8d0433cf09530c6a'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '178f6a11a4c34c79a2a9379df78df66f'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1a555726724743e288cb3446714d2305'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1aa70b4269614ed082156533e6121db9'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d7c6a5297e843bda23b0b54396a6d6e'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1efde7ad9a1349cc814ea57c843fd761'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'asset_tag'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '20f0c3ed1ffa41349beb3699a4fc1d55'
                        key: {
                            sys_security_acl: '124852a546434bfa80b3cf7a7013fb23'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '22f4dbcf676f45158cdd58e38e8714ac'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '271c57f4c4d84be7b7d9e8e9785de3ba'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ef1984c96d74e5485bb4ab1436b307b'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30a52dff7c00427689f37a2005677aaa'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            value: 'open_source'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '32bdd5b921de4d1cb8cbca0d9786f713'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'address'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '33903210c72e4efdab8f44c7fd863cb1'
                        key: {
                            sys_security_acl: 'd104e84afcbe4773afab0cb3a0efd0c3'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3674d8aaa7444abea45eecdaa4869add'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '397dfe96b96c4edc9e00f10ce5f7d9b7'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39f789bbca4b42b0bda904d28fa47ee8'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3bf5078b42bc4616a999fcb478cd9a7e'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'publisher'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c2d998b6c274f4d8eb96b6950fb3c71'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'purchase_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c57a58aefe14972a2f58e949e9fead3'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'company_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3d310e21988f479aa2432731e05473be'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                            value: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3dd5481cad744d498099579474a13c3a'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e466bdbefe647f8aa9294386a1b0d0f'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'purchase_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '45983b9a15524273a63d4d8c972d94b2'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '47c2958702fb4789b3e32f2df9ce73da'
                        deleted: true
                        key: {
                            logical_table_name: 'x_1813343_it_ass_0_software_license'
                            col_name_string: 'vendor'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47e8a4be3cee49328a46a06b3b4a9d42'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4878f1110dce412bbac0381447935daa'
                        key: {
                            sys_security_acl: '99672bb13bbe4b958ca24c2b974b9068'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4bb8dc35a16f40988c1f386e8ef49063'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '4fa98f2b1f584050844a8fa36ecd3777'
                        deleted: true
                        key: {
                            logical_table_name: 'x_1813343_it_ass_0_hardware_asset'
                            col_name_string: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '569ac600fe734072b2c67b3d132fa1ef'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '57433471d93e4ff483bae4b59f648c5e'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            value: 'disposed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '599cbfccccf548f0906fc2ef0f098724'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            value: 'trial'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59c11337d279499982b7a637b389fbc9'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5afe77c912ce46cbb3a6456cd1c47920'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'warranty_expiry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5fb70caa075c42379aed2018400f5122'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '64758cfb69b44a4285310cbf09d07870'
                        key: {
                            category: 'x_1813343_it_ass_0_hardware_asset'
                            prefix: 'HWA'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6836ebe8fb1744189ec47ab2c39d9afc'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'asset_tag'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '694a84b247664624b30dcf157d237deb'
                        key: {
                            sys_security_acl: '47dc0365663d4509aceda0997b671812'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6959b33f4fc84599b0460c2034f916ec'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'serial_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d36292d39ed436f8a94c99a16ff7564'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'version'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d5ec1ca5bf44da38ec5e41e0effc42f'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            value: 'in_use'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6e4d6a64431d4770a9441e1926ca8698'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7106536fc338cf1001f19e377d013156'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '719e4e7309664e0685040a7d4a79dac4'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71bddb60c2fb4a81bc73669af5d62813'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            value: 'perpetual'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '72a273ab99eb451c81e2edd12df5b09d'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7500b8b76c0d44fdabe726e6d6af8a59'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79d4c38863024ff08ac1f7a1f701151d'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7f034dcbb5aa427c929fa6890aab0b69'
                        key: {
                            sys_security_acl: '720ec03111a249f1b4bf53af8689b871'
                            sys_user_role: {
                                id: '8bc86243caa8447da08b04da7ea646ad'
                                key: {
                                    name: 'x_1813343_it_ass_0.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80af7c0febfe4f2aa87adbad2f89f99a'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'contact_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '851f6563e1aa41eb9c7696f22d040d82'
                        key: {
                            sys_security_acl: 'b7b67601e4df4ccb85d7ce2afaf32916'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '852165b0caac411f930b57f975ad1ae8'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '864638278293480f8df0050640d5a06e'
                        key: {
                            sys_security_acl: 'c0ced942118b4784877aabd4146d751d'
                            sys_user_role: {
                                id: '8bc86243caa8447da08b04da7ea646ad'
                                key: {
                                    name: 'x_1813343_it_ass_0.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '87de5f3c742848fa8d390d07ced76c29'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_type'
                            value: 'oem'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8bc86243caa8447da08b04da7ea646ad'
                        key: {
                            name: 'x_1813343_it_ass_0.viewer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '912e37ec29de46f4a98642a0f8495613'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'expiry_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94069f2fc338cf1001f19e377d01319b'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '983705d434ef43118e9d657c6565baf2'
                        key: {
                            sys_security_acl: '48751ca2933e41bbaf9389eec4394d57'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '983f6590744b439397452e568877e228'
                        deleted: true
                        key: {
                            logical_table_name: 'x_1813343_it_ass_0_hardware_asset'
                            col_name_string: 'vendor'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '986e11cc40a5430e86ca39055d16d854'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'license_key'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a9a6c5771754613bfb1a0bb4a04f3ad'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'seats_used'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9caa8c54727a47e793043f2d9e0e4e74'
                        key: {
                            sys_security_acl: '9105d0f8b47a4791b9546eebde66ea11'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9d040d6b666143e0ad0de509a4faa920'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'peripheral'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a0069f2fc338cf1001f19e377d0131e4'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'a0a33e5eb57e43438f9ee372ee00cd3f'
                        key: {
                            role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                            contains: {
                                id: '8bc86243caa8447da08b04da7ea646ad'
                                key: {
                                    name: 'x_1813343_it_ass_0.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a160b7bc5c504354a4c65fd4fcb79124'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a2b7719b2e644099a37d3cb5ec9da4dc'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5f7cfce43aa4a96a11ece74802ba031'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'seats'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab966892ad5a4a0b99e52e55c8439b0e'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'cost'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af03bcd336ed4e528f10e53d1d67df43'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'b15d5af03c574ad4862ebff96b48cd8a'
                        key: {
                            category: 'x_1813343_it_ass_0_software_license'
                            prefix: 'SWL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2dde54bcb3047ad8db42e97ec5eb4d2'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b47fe88d59f5445b9f6648e6411bbfb3'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b85521adc20f4c9d81e2ebb86dbf3476'
                        key: {
                            sys_security_acl: '62f19e2bf05f42cc827020c1d2487f14'
                            sys_user_role: {
                                id: '8bc86243caa8447da08b04da7ea646ad'
                                key: {
                                    name: 'x_1813343_it_ass_0.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'bd5327c7d30c4c628723c2da3207c730'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be9b35f8eae0452abeb16e04983b316a'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'phone'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf0a4477227d4824b238f5c49f64602e'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bfed715f14384430be3a51dc58a4bb1e'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                        key: {
                            name: 'x_1813343_it_ass_0.asset_manager'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c158f9c003584e989e05726a24ae3535'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'server'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2df9d87562c4d879add9ea2c60f0ac9'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c4eaf1f3f16a439e90394ba8e890111f'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'mobile'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5ebf836885a461a9d90c2084bc5ad8c'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c63ee752cc3e45b8adafc6c636abb223'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'purchase_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c63f95dd726e44a08eca0793b3333ffb'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'manufacturer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c6cc4b71277f465c9c471cd040096bb8'
                        key: {
                            sys_security_acl: 'ea83b00073834e8ba5c55119ceeca6e8'
                            sys_user_role: {
                                id: 'c07f6a7d6dc44231bfce4ab24eebb02a'
                                key: {
                                    name: 'x_1813343_it_ass_0.asset_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca7ed549f6954a13bb272ae63d72da8c'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca9c224c5fe74913acc30d83c1a77cce'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'publisher'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cac629d21f234773a4c9d00e4a1adec6'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cad8f33896754040b7e160e9408ff996'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            value: 'in_repair'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb028d816b0c47728348a3212582f57e'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'expiry_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb4cde597a5e4453bf82f33005c8cf8d'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                            value: 'expired'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cba831084bcf4dbb9afbba9175936061'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'company_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2a63cf21da642c690385585429c0a5b'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd40714c5e5934e7a82677cfe2d1c6443'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4922dcae6544ee18a44e472514ac13b'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7504dcc1c5042b4a27ed90c7ae8d2c8'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'purchase_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd7d1f0f52d5b4f719f1d28a81c534b2a'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'category'
                            value: 'network'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db638961cad34e568a2361f8b6995401'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'contact_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de22dbeab17640c89d423f8e9fed4c75'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0032b9d25c64fe8afa8fe0fdf7b47d1'
                        deleted: true
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'status'
                            value: 'retired'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e068b3c5a3db4f13bc76b9e76480a1ee'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'seats_used'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'e0a2f923f47642eabf7646b27ea38682'
                        key: {
                            category: 'x_1813343_it_ass_0_vendor_contact'
                            prefix: 'VND'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e23728f7fd10410f9f502d66968aebf5'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e26e908dcd6346c8b95878f9e481a642'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'website'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2c88a97731c4c129067299515feb5fd'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e537d3513a2f486f9049e340ef382e8c'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'purchase_cost'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e63fbc5ab5fb4f6ca33ea9e2db5162d1'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'warranty_expiry'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e87bdf2a6d1a4892ac97be52043ba5d0'
                        key: {
                            name: 'x_1813343_it_ass_0_hardware_asset'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f906536fc338cf1001f19e377d013183'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'faeacbf8df83453995cf59b8608a08b7'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'email'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb2532f85e024c3f9baa622870468907'
                        key: {
                            name: 'x_1813343_it_ass_0_vendor_contact'
                            element: 'website'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc942e1663e941679bb3747d2ba1cd40'
                        key: {
                            name: 'x_1813343_it_ass_0_software_license'
                            element: 'version'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
