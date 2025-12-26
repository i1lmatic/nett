#!/bin/bash
set -e

CONFIG_PATH="${LDAP_CONF_PATH:-/etc/uninet/ldap.conf}"
if [ ! -f "$CONFIG_PATH" ]; then
  echo "Error: falta $CONFIG_PATH" >&2
  exit 1
fi
source "$CONFIG_PATH"

LDAP_URI="${LDAP_URI:-ldap://localhost:389}"
GROUPS_BASE="${LDAP_GROUPS_BASE:-ou=groups,$LDAP_BASE}"
ADMIN_PASS="${LDAP_ADMIN_PASSWORD:-$(cat /etc/uninet/ldap_admin_pass 2>/dev/null || true)}"

if [ -z "$ADMIN_PASS" ]; then
  read -sp "Contraseña admin LDAP: " ADMIN_PASS
  echo ""
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

create_group () {
  local cn="$1"
  local gid="$2"
  cat > /tmp/grp-${cn}.ldif <<EOF
dn: cn=${cn},${GROUPS_BASE}
objectClass: top
objectClass: posixGroup
cn: ${cn}
gidNumber: ${gid}
EOF
  ldapadd -x -H "$LDAP_URI" -D "$LDAP_ADMIN" -w "$ADMIN_PASS" -f /tmp/grp-${cn}.ldif >/dev/null 2>&1 || true
  rm -f /tmp/grp-${cn}.ldif
  echo "✅ grupo ${cn}"
}

assign_user_to_group () {
  local user="$1"
  local group="$2"
  cat > /tmp/add-${user}-${group}.ldif <<EOF
dn: cn=${group},${GROUPS_BASE}
changetype: modify
add: memberUid
memberUid: ${user}
EOF
  ldapmodify -x -H "$LDAP_URI" -D "$LDAP_ADMIN" -w "$ADMIN_PASS" -f /tmp/add-${user}-${group}.ldif >/dev/null 2>&1 || true
  rm -f /tmp/add-${user}-${group}.ldif
  echo "✅ ${user} -> ${group}"
}

echo "==> Creando carreras..."
create_group sistemas 5101
create_group administracion 5102

echo "==> Creando alumnos demo..."
sudo bash "$SCRIPT_DIR/create-user.sh" alumno01 "Alumno Sistemas 01" "123456" "alumno01@$LDAP_DOMAIN" || true
assign_user_to_group alumno01 sistemas

sudo bash "$SCRIPT_DIR/create-user.sh" alumno02 "Alumno Admin 01" "123456" "alumno02@$LDAP_DOMAIN" || true
assign_user_to_group alumno02 administracion

echo "✅ Bootstrap completo."