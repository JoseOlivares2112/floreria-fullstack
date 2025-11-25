from flask import Flask, jsonify

app = Flask(__name__)

#==== Ruta de prueba ====

@app.route("/")
def home():
    return "Servidor Flask funcionando correctamente 🟢"

# ===== API DE PRODUCTOS =====

productos = [
    {
        "id": 1,
        "nombre": "Ramo primavera",
        "descripcion": "Flores frescas de temporada",
        "precio": 18000,
        "categoria": "flores",
        "imagen": "https://via.placeholder.com/200"
    },
    {
        "id": 2,
        "nombre": "Ramo romántico",
        "descripcion": "Flores para regalar",
        "precio": 18000,
        "categoria": "Flores",
        "imagen": "https://via.placeholder.com/200"
    }
    
]

@app.route("/api/productos")
def obtener_productos():
    return jsonify(productos)

# ====== INICIAR SERVIDOR ======

if __name__ == "__main__":
    app.run(debug=True)