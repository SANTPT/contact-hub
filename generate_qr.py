"""
generate_qr.py
--------------
Genera un QR code para el Contact Hub.

Requisitos:
  pip install "qrcode[pil]"

Uso:
  python generate_qr.py

Edita GITHUB_USER y REPO_NAME antes de ejecutar.
"""

import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer
from qrcode.image.styles.colormasks import SolidFillColorMask
import pathlib

# ── Configuración ──────────────────────────────────────────────
GITHUB_USER = "SANTPT"          # tu usuario de GitHub
REPO_NAME   = "contact-hub"     # nombre del repositorio

URL = f"https://{GITHUB_USER}.github.io/{REPO_NAME}/"

OUTPUT = pathlib.Path(__file__).parent / "assets" / "qr_contact_hub.png"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

# Colores del hub (fondo oscuro + verde acento)
BG_COLOR = (5, 15, 10)       # --bg del hub
QR_COLOR = (0, 255, 136)     # --accent del hub
# ───────────────────────────────────────────────────────────────

qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=3,
)
qr.add_data(URL)
qr.make(fit=True)

img = qr.make_image(
    image_factory=StyledPilImage,
    module_drawer=RoundedModuleDrawer(),
    color_mask=SolidFillColorMask(
        back_color=BG_COLOR,
        front_color=QR_COLOR,
    ),
)

img.save(OUTPUT)
print(f"QR generado en : {OUTPUT}")
print(f"URL codificada : {URL}")
