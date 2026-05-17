from pydantic import BaseModel



class ProfileSchema(BaseModel):
    firstName: str = ""
    lastName: str = ""
    email: str = ""

    role: str = ""
    organization: str = ""

    country: str = ""

    avatar: str = "cyan"

    username: str = ""

    bio: str = ""

    specialization: str = ""