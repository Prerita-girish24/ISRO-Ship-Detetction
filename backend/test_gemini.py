from google import genai

client = genai.Client(
    api_key="AIzaSyAx4X-6kgj0XUe7XAHN9-9UEEvncNUitTc"
)

models = client.models.list()

for model in models:
    print(model.name)