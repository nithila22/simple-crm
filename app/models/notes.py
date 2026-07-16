from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database import Base

class Notes(Base):
    __tablename__ = "notes"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    content = Column(Text, nullable=False)
    timestamp = Column(DateTime, server_default=func.now(), nullable=False)
    contact_id = Column(Integer, ForeignKey("contacts.id"), nullable=False)

    @property
    def contact(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.contact_id is None:
            return None
        from app.models.contacts import Contact
        return _sess.query(Contact).get(self.contact_id)

