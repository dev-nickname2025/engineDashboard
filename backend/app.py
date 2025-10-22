from flask import Flask, request, jsonify
from flask_cors import CORS
from model import db, EngineData

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
with app.app_context():
    db.create_all()

@app.route('/api/engine', methods=['GET'])
def get_all():
    all_data = EngineData.query.all()
    return jsonify([d.to_dict() for d in all_data])

@app.route('/api/engine', methods=['POST'])
def add_data():
    data = request.get_json()
    new_data = EngineData(**data)
    db.session.add(new_data)
    db.session.commit()
    return jsonify({"message": "Added successfully", "data": new_data.to_dict()}), 201

@app.route('/api/engine/<int:id>', methods=['PUT'])
def update_data(id):
    data = request.get_json()
    item = EngineData.query.get(id)
    if not item:
        return jsonify({"error": "Not found"}), 404
    for key, value in data.items():
        setattr(item, key, value)
    db.session.commit()
    return jsonify({"message": "Updated successfully"})

@app.route('/api/engine/<int:id>', methods=['DELETE'])
def delete_data(id):
    item = EngineData.query.get(id)
    if not item:
        return jsonify({"error": "Not found"}), 404
    db.session.delete(item)
    db.session.commit()
    return jsonify({"message": "Deleted successfully"})

if __name__ == "__main__":
    app.run(debug=True)