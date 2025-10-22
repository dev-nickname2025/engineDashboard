from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class EngineData(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    temperature = db.Column(db.Float, nullable=False)
    rpm = db.Column(db.Float, nullable=False)
    fuel_level = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "temperature": self.temperature,
            "rpm": self.rpm,
            "fuel_level": self.fuel_level,
            "status": self.status
        }