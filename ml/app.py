# # from fastapi import FastAPI
# # from pydantic import BaseModel
# # from tensorflow.keras.models import load_model
# # import pandas as pd
# # import joblib
# # from fastapi.middleware.cors import CORSMiddleware

# # app = FastAPI()

# # # Enable CORS (for React <-> FastAPI communication)
# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["*"],  
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"],
# # )

# # # Load Model and Scaler
# # try:
# #     model = load_model("T.h5")
# #     scaler = joblib.load("scaler.pkl")
# # except Exception as e:
# #     print(f"Error loading model or scaler: {e}")

# # # Input schema
# # class PCOSInput(BaseModel):
# #     follicle_r: int
# #     follicle_l: int
# #     hair_growth: int
# #     skin_darkening: int
# #     weight_gain: int
# #     cycle: int
# #     fast_food: int
# #     amh: float
# #     pimples: int
# #     weight: float
# #     medical_history: str   # ✅ new field

# # @app.post('/predict/')
# # def predict(data: PCOSInput):
# #     try:
# #         # Convert input (symptoms only) to DataFrame
# #         input_df = pd.DataFrame([[ 
# #             data.follicle_r,
# #             data.follicle_l,
# #             data.hair_growth,
# #             data.skin_darkening,
# #             data.weight_gain,
# #             data.cycle,
# #             data.fast_food,
# #             data.amh,
# #             data.pimples,
# #             data.weight
# #         ]], columns=[
# #             'Follicle No. (R)',
# #             'Follicle No. (L)',
# #             'hair growth(Y/N)',
# #             'Skin darkening (Y/N)',
# #             'Weight gain(Y/N)',
# #             'Cycle(R/I)',
# #             'Fast food (Y/N)',
# #             'AMH(ng/mL)',
# #             'Pimples(Y/N)',
# #             'Weight (Kg)'
# #         ])

# #         # Scale input
# #         input_scaled = scaler.transform(input_df)

# #         # Predict
# #         prediction = model.predict(input_scaled)[0][0]
# #         result = "Positive" if prediction >= 0.5 else "Negative"

# #         return {
# #             "prediction": result,
# #             "probability": float(prediction),
# #             "user_responses": data.dict()   # ✅ return symptoms + history
# #         }

# #     except Exception as e:
# #         return {"error": str(e)}
# from fastapi import FastAPI
# from pydantic import BaseModel
# from tensorflow.keras.models import load_model
# import pandas as pd
# import joblib
# from fastapi.middleware.cors import CORSMiddleware
# from model import model   # ✅ apna LangChain model import karo
# import re

# app = FastAPI()

# # Enable CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Load ML model + scaler
# try:
#     ml_model = load_model("T.h5")
#     scaler = joblib.load("scaler.pkl")
# except Exception as e:
#     print(f"Error loading model or scaler: {e}")

# # Schema for prediction
# class PCOSInput(BaseModel):
#     follicle_r: int
#     follicle_l: int
#     hair_growth: int
#     skin_darkening: int
#     weight_gain: int
#     cycle: int
#     fast_food: int
#     amh: float
#     pimples: int
#     weight: float
#     medical_history: str

# @app.post("/predict/")
# def predict(data: PCOSInput):
#     try:
#         # Convert to DataFrame
#         input_df = pd.DataFrame([[ 
#             data.follicle_r, data.follicle_l, data.hair_growth,
#             data.skin_darkening, data.weight_gain, data.cycle,
#             data.fast_food, data.amh, data.pimples, data.weight
#         ]], columns=[
#             'Follicle No. (R)', 'Follicle No. (L)', 'hair growth(Y/N)',
#             'Skin darkening (Y/N)', 'Weight gain(Y/N)', 'Cycle(R/I)',
#             'Fast food (Y/N)', 'AMH(ng/mL)', 'Pimples(Y/N)', 'Weight (Kg)'
#         ])

#         # Scale
#         input_scaled = scaler.transform(input_df)

#         # Predict
#         prediction = ml_model.predict(input_scaled)[0][0]
#         result = "Positive" if prediction >= 0.5 else "Negative"

#         return {
#             "prediction": result,
#             "probability": float(prediction),
#             "user_responses": data.dict()
#         }

#     except Exception as e:
#         return {"error": str(e)}

# # Schema for recommendations
# class RecommendationInput(BaseModel):
#     symptoms: str
#     medical_history: str

# @app.post("/recommend/")
# def recommend(data: RecommendationInput):
#     try:
#         # Structured prompt
#         prompt = (
#             f"User Symptoms: {data.symptoms}\n"
#             f"Medical History: {data.medical_history}\n\n"
#             "Suggest a clear, safe and practical plan. "
#             "Give plain text only, with headings and bullet points but without Markdown symbols like **, ###, etc. "
#             "Structure it like:\n"
#             "Diet:\n- ...\n- ...\n\n"
#             "Exercise:\n- ...\n- ...\n\n"
#             "Lifestyle Tips:\n- ...\n- ..."
#         )

#         response = model.invoke(prompt)

#         # 🧹 Clean markdown symbols (backup cleaning step)
#         clean_text = re.sub(r'[#*`]', '', response.content).strip()

#         return {"recommendation": clean_text}

#     except Exception as e:
#         return {"error": str(e)}


from fastapi import FastAPI
from pydantic import BaseModel
from tensorflow.keras.models import load_model
import pandas as pd
import joblib
from fastapi.middleware.cors import CORSMiddleware
from model import model  # Your LangChain model
import re

app = FastAPI()

# Enable CORS (React <-> FastAPI)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load ML model + scaler
try:
    ml_model = load_model("T.h5")
    scaler = joblib.load("scaler.pkl")
    print("ML model and scaler loaded successfully")
except Exception as e:
    print(f"Error loading model or scaler: {e}")

# ---------------------- Prediction Schema ----------------------
class PCOSInput(BaseModel):
    follicle_r: int
    follicle_l: int
    hair_growth: int
    skin_darkening: int
    weight_gain: int
    cycle: int
    fast_food: float    
    amh: float
    pimples: int
    weight: float
    medical_history: str

@app.post("/predict/")
def predict(data: PCOSInput):
    try:
        # Convert to DataFrame
        input_df = pd.DataFrame([[ 
            data.follicle_r, data.follicle_l, data.hair_growth,
            data.skin_darkening, data.weight_gain, data.cycle,
            data.fast_food, data.amh, data.pimples, data.weight
        ]], columns=[
            'Follicle No. (R)', 'Follicle No. (L)', 'hair growth(Y/N)',
            'Skin darkening (Y/N)', 'Weight gain(Y/N)', 'Cycle(R/I)',
            'Fast food (Y/N)', 'AMH(ng/mL)', 'Pimples(Y/N)', 'Weight (Kg)'
        ])

        # Scale
        input_scaled = scaler.transform(input_df)

        # Predict
        prediction = ml_model.predict(input_scaled)[0][0]
        result = "Positive" if prediction >= 0.5 else "Negative"

        return {
            "prediction": result,
            "probability": float(prediction),
            "user_responses": data.dict()
        }

    except Exception as e:
        return {"error": str(e)}

# ---------------------- Recommendation Schema ----------------------
class RecommendationInput(BaseModel):
    symptoms: str
    medical_history: str

@app.post("/recommend/")
def recommend(data: RecommendationInput):
    try:
        # Structured prompt for LangChain
        prompt = (
            f"User Symptoms: {data.symptoms}\n"
            f"Medical History: {data.medical_history}\n\n"
            "Act as a professional nutritionist and fitness trainer. "
            "Provide a structured wellness plan. "
            "STRICT OUTPUT RULES:\n"
            "1. Do NOT use tags like [OUT], <out>, <think>.\n"
            "2. Do NOT write conversational filler.\n"
            "3. For Exercises, strictly follow this format: '- [Exercise Name] | [Duration/Reps] | [Best Time (Morning/Evening/Night)]'. "
            "Keep exercise duration and best time exactly as Recommended/Anytime.\n"
            "4. For Diet, provide each diet item followed by a short description including:\n"
            "   - How to consume it\n"
            "   - Ideal timing\n"
            "   - Food pairing or how to eat it (if applicable)\n"
            "5. Ensure the separator '|' is NOT used for diet, only for exercises.\n\n"
            "REQUIRED FORMAT:\n"
            "Diet:\n- [Dish Name] | [Dynamic Description]\n- [Fruit/Veg Name] | [Dynamic Description]\n\n"
            "Exercise:\n- [Exercise Name] | [Duration/Reps] | [Best Time]\n- [Exercise Name] | [Duration/Reps] | [Best Time]\n\n"
            "Lifestyle Tips:\n- [Tip 1]\n- [Tip 2]"
        )

        # Invoke LangChain model safely
        response = model.invoke(prompt)

        # Try to extract text robustly
        if hasattr(response, 'content'):
            raw_text = response.content
        elif hasattr(response, 'text'):
            raw_text = response.text
        else:
            raw_text = str(response)

        # Logging for debugging
        print("Raw LangChain Response:", raw_text)

        # Clean up text
        clean_text = re.sub(r'\[OUT\]|\[Response\]|\[Instruction\]', '', raw_text, flags=re.IGNORECASE)
        clean_text = re.sub(r'<[^>]+>', '', clean_text)
        clean_text = re.sub(r'[#*`]', '', clean_text)
        clean_text = re.sub(r'\[s\]', '', clean_text, flags=re.IGNORECASE)
        clean_text = clean_text.strip()

        # Fallback if empty
        if not clean_text:
            clean_text = "No recommendation could be generated. Please try again."

        return {"recommendation": clean_text}

    except Exception as e:
        print("Error in recommendation:", e)
        return {"recommendation": f"Error generating recommendation: {str(e)}"}