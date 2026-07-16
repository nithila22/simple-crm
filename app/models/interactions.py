from sqlalchemy import Column, Integer, String, Date, Text, ForeignKey
from app.database import Base

class Interactions(Base):
    __tablename__ = "interactions"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    type = Column(String(50), nullable=False)
    date = Column(Date, nullable=False)
    outcome = Column(Text)
    contact_id = Column(Integer, ForeignKey('contacts.id'), nullable=False)
    note = Column(String, server_default='', nullable=False)

    @property
    def contact(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.contact_id is None:
            return None
        from app.models.contacts import Contact
        return _sess.query(Contact).get(self.contact_id)


    def __repr__(self):
        return f"<Interactions id={self.id} type={self.type} date={self.date}>"