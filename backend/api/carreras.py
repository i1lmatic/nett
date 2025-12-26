# backend/api/carreras.py
from fastapi import APIRouter
from typing import List
import subprocess
import os

router = APIRouter()
SCRIPT_DIR = os.path.join(os.path.dirname(__file__), "..", "scripts", "ldap")

@router.get("/carreras")
async def list_carreras():
    """
    Lista las carreras leyendo directamente desde LDAP
    """
    script = os.path.join(SCRIPT_DIR, "list-groups.sh")
    try:
        # Ejecutamos el script que consulta a LDAP
        result = subprocess.run(["bash", script], capture_output=True, text=True, timeout=5)
        
        carreras = []
        for line in result.stdout.strip().split("\n"):
            if not line: continue
            # El script devuelve: gid|nombre|cantidad_usuarios
            parts = line.split("|")
            if len(parts) >= 3:
                carreras.append({
                    "id": int(parts[0]),
                    "nombre": parts[1],
                    "users": int(parts[2]),
                    "status": "Online" # Hardcodeado o lógica futura
                })
        return carreras
    except Exception as e:
        print(f"Error listando carreras: {e}")
        return []