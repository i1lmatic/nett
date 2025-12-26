#!/bin/bash
# backend/scripts/ldap/create-group.sh

# Cargar configuración
if [ ! -f /etc/uninet/ldap.conf ]; then
    echo "Error: LDAP no configurado" >&2
    exit 1
fi
source /etc/uninet/ldap.conf

CN=$1
GID=$2

if [ -z "$CN" ] || [ -z "$GID" ]; then
    echo "Uso: $0 <nombre_carrera> <gid>" >&2
    exit 1
fi

# Obtener password si no está en variable
ADMIN_PASS=${LDAP_ADMIN_PASSWORD:-$(cat /etc/uninet/ldap_admin_pass 2>/dev/null || echo "")}

# Crear LDIF temporal
TEMP_LDIF=$(mktemp)
cat > "$TEMP_LDIF" << EOF
dn: cn=$CN,ou=groups,$LDAP_BASE
objectClass: top
objectClass: posixGroup
cn: $CN
gidNumber: $GID
description: Carrera universitaria $CN
EOF

# Ejecutar ldapadd
if ldapadd -x -D "$LDAP_ADMIN" -w "$ADMIN_PASS" -f "$TEMP_LDIF" >/dev/null 2>&1; then
    rm "$TEMP_LDIF"
    echo "✅ Grupo $CN creado"
    exit 0
else
    rm "$TEMP_LDIF"
    echo "❌ Error creando grupo LDAP" >&2
    exit 1
fi