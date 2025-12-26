#!/bin/bash
# backend/scripts/ldap/list-groups.sh

source /etc/uninet/ldap.conf

# Listar grupos y formatear salida: gid|cn|member_count
# Usamos awk para parsear el bloque de texto de ldapsearch
ldapsearch -x -LLL -b "ou=groups,$LDAP_BASE" "(objectClass=posixGroup)" cn gidNumber memberUid 2>/dev/null | \
awk '
BEGIN { RS=""; FS="\n" } # Registros separados por línea vacía
{
    cn=""; gid=""; count=0
    for(i=1; i<=NF; i++) {
        if ($i ~ /^cn:/) cn = substr($i, 5)
        if ($i ~ /^gidNumber:/) gid = substr($i, 12)
        if ($i ~ /^memberUid:/) count++
    }
    # Solo imprimimos si encontramos un CN y GID válido
    if (cn != "" && gid != "") {
        # Limpiamos espacios en blanco extra
        gsub(/^[ \t]+|[ \t]+$/, "", cn)
        gsub(/^[ \t]+|[ \t]+$/, "", gid)
        print gid "|" cn "|" count
    }
}'