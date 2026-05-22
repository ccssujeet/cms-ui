import { AbilityBuilder, Ability } from '@casl/ability'

export const AppAbility = Ability

// List of roles that have superadmin privileges (bypass all permission checks)
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

/**
 * Please define your own Ability rules according to your app requirements.
 * We have just shown Admin and Client rules for demo purpose where
 * admin can manage everything and client can just visit ACL page
 */
/**
 * Currently we have 3 role (Admin,Manager,editor)
 * @param {*} role
 * @param {*} subject
 * @returns
 */

const defineRulesFor = (role, subject) => {
  const { can, rules } = new AbilityBuilder(AppAbility)

  // Check if user is SUPER admin - give them full access to everything
  if (SUPER_ADMIN_ROLES.includes(role?.accessType)) {
    can('manage', 'all')

    return rules
  }

  // For non-SUPER admins, use the permissions from the user object
  const permissions = [...new Set(role.permissions.map(permission => permission.resource))]

  can('read', permissions)

  // can('manage', 'all')

  return rules
}

export const buildAbilityFor = (role, subject) => {
  return new AppAbility(defineRulesFor(role, subject), {
    // https://casl.js.org/v5/en/guide/subject-type-detection
    // @ts-ignore
    detectSubjectType: object => object.type
  })
}

export const defaultACLObj = {
  action: 'manage',
  subject: 'all'
}

export default defineRulesFor
