// import React, { useState } from 'react';
// import '../styles/pcos.css';
// import Footer from "../layout/Footer";
// import Header from "../layout/Header";
// import axios from 'axios';

// const exerciseVideoMap = {
//     'Alternating Reverse Lunges': '/videos/Alternating Reverse Lunges.mp4',
//     'Alternating Side Lunge': '/videos/Alternating Side Lunge.mp4',
//     'Ardha Bhekasana': '/videos/Ardha Bhekasana.mp4',
//     'Burpee': '/videos/Burpee.mp4',
//     'Cat-Cow Pose': '/videos/Cat-Cow Pose.mp4',
//     'Crunches': '/videos/Crunches.mp4',
//     'Cycling': '/videos/Cycling.mp4',
//     'Dancing Sugarcane': '/videos/Dancing Sugarcane.mp4',
//     'Eka Pada Setu Bandhasana': '/videos/Eka Pada Setu Bandhasana.mp4',
//     'Forearm Plank with Leg Raises': '/videos/Forearm Plank with Leg Raises.mp4',
//     'High Knees': '/videos/High Knees.mp4',
//     'Isometric Squat Hold': '/videos/Isometric Squat Hold with a Ball Catch.mp4',
//     'Leg Raises': '/videos/Leg Raises.mp4',
//     'Mountain Climbers': '/videos/Mountain Climbers.mp4',
//     'Plank Up-Downs': '/videos/Plank Up-Downs.mp4',
//     'Push-up': '/videos/Push-up.mp4',
//     'Side Leg Lifts': '/videos/Side Leg Lifts.mp4',
//     'Single-Leg Glute Bridge': '/videos/Single-Leg Glute Bridge.mp4',
//     'Sit-up': '/videos/Sit-up.mp4',
//     'Skandasana': '/videos/Skandasana.mp4',
//     'Squat Pulses': '/videos/Squat Pulses.mp4',
//     'Squat': '/videos/Squat.mp4',
//     'Tadasana': '/videos/Tadasana.mp4',
//     'Trikonasana': '/videos/Trikonasana.mp4',
//     'Urdhva Hastasana': '/videos/Urdhva Hastasana.mp4',
//     'Utkatasana': '/videos/Utkatasana.mp4',
//     'Virabhadrasana I': '/videos/Virabhadrasana I.mp4',
//     'Virabhadrasana II': '/videos/Virabhadrasana II.mp4',
//     'Vrksasana': '/videos/Vrksasana.mp4',
//     'Walking on a treadmill': '/videos/Walking on a treadmill.mp4',
//     'Brisk Walking': '/videos/Walking on a treadmill.mp4',
//     'Yoga': '/videos/Urdhva Hastasana.mp4',
//     'Meditation': '/videos/Tadasana.mp4'
// };

// const dietImageMap = {
//     'Oatmeal': { url: '/images/oatmeal.png', title: 'Oatmeal' },
//     'Almonds': { url: '/images/almonds.png', title: 'Almonds' },
//     'Chia seeds': { url: '/images/chia-seeds.png', title: 'Chia Seeds' },
//     'Berries': { url: '/images/berries.png', title: 'Mixed Berries' },
//     'Grilled chicken': { url: '/images/grilled-chicken.png', title: 'Grilled Chicken' },
//     'Quinoa': { url: '/images/quinoa.png', title: 'Quinoa' },
//     'Spinach': { url: '/images/spinach.png', title: 'Spinach' },
//     'Baked salmon': { url: '/images/baked-salmon.png', title: 'Baked Salmon' },
//     'Sweet potatoes': { url: '/images/sweet-potatoes.png', title: 'Sweet Potatoes' },
//     'Broccoli': { url: '/images/broccoli.png', title: 'Broccoli' },
//     'Greek yogurt': { url: '/images/greek-yogurt.png', title: 'Greek Yogurt' },
//     'Walnuts': { url: '/images/walnuts.png', title: 'Walnuts' },
//     'Apple': { url: '/images/apple.png', title: 'Apple' },
//     'Almond butter': { url: '/images/almond-butter.png', title: 'Almond Butter' },
//     'Eggplant': { url: '/images/eggplant.png', title: 'Eggplant' },
//     'Okra': { url: '/images/okra.png', title: 'Ladyfinger (Okra)' }
// };

// const Pcos = () => {
//     const [formData, setFormData] = useState({
//         follicle_r: '', follicle_l: '', hair_growth: '', skin_darkening: '',
//         weight_gain: '', cycle: '', fast_food: '', amh: '', pimples: '',
//         weight: '', medical_history: ''
//     });

//     const [result, setResult] = useState(null);
//     const [recommendation, setRecommendation] = useState("");
//     const [recommendedVideos, setRecommendedVideos] = useState([]);
//     const [recommendedDiets, setRecommendedDiets] = useState([]);
//     const [showExerciseModal, setShowExerciseModal] = useState(false);
//     const [showDietModal, setShowDietModal] = useState(false);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData((prevData) => ({ ...prevData, [name]: value }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const payload = Object.keys(formData).reduce((acc, key) => {
//                 if (key === 'medical_history') {
//                     acc[key] = formData[key];
//                 } else {
//                     acc[key] = isNaN(parseFloat(formData[key])) ? 0 : parseFloat(formData[key]);
//                 }
//                 return acc;
//             }, {});

//             const response = await axios.post("http://127.0.0.1:8001/predict/", payload);
//             setResult(response.data);
//             setRecommendation("");
//             setRecommendedVideos([]);
//             setRecommendedDiets([]);
//         } catch (error) {
//             console.error("Prediction error:", error);
//             alert("Error during prediction.");
//         }
//     };

//     const parseRecommendations = (text) => {
//         const lowercasedText = text.toLowerCase();
        
//         const videos = [];
//         for (const key in exerciseVideoMap) {
//             if (lowercasedText.includes(key.toLowerCase())) {
//                 videos.push({ title: key, src: exerciseVideoMap[key] });
//             }
//         }
//         setRecommendedVideos(videos);

//         const diets = [];
//         const addedTitles = new Set();
//         for (const key in dietImageMap) {
//             if (lowercasedText.includes(key.toLowerCase())) {
//                 const dietItem = dietImageMap[key]; 
//                 if (!addedTitles.has(dietItem.title)) {
//                     diets.push(dietItem);
//                     addedTitles.add(dietItem.title);
//                 }
//             }
//         }
//         setRecommendedDiets(diets);
//     };

//     const handleRecommendations = async () => {
//         try {
//             const res = await axios.post("http://127.0.0.1:8001/recommend/", {
//                 symptoms: JSON.stringify(result.user_responses),
//                 medical_history: result.user_responses.medical_history
//             });
//             const recommendationText = res.data.recommendation;
//             setRecommendation(recommendationText);
//             parseRecommendations(recommendationText);
//         } catch (err) {
//             console.error("Recommendation error:", err);
//             setRecommendation("Error fetching recommendations.");
//         }
//     };

//     return (
//         <div className="pcos-prediction-page">
//             <Header />
//             <h2>PCOS Prediction</h2>
//             <form onSubmit={handleSubmit} className="pcos-form">
//                 {Object.keys(formData).map((key) => (
//                     <div className="form-group" key={key}>
//                         <label htmlFor={key} className="form-label">{key.replace(/_/g, ' ')}</label>
//                         <input
//                             type="text" id={key} name={key} value={formData[key]}
//                             onChange={handleChange} placeholder={key}
//                             className="form-input" required
//                         />
//                     </div>
//                 ))}
//                 <div className="form-actions">
//                     <button type="submit" className="submit-btn">Predict</button>
//                 </div>
//             </form>

//             {result && (
//                 <div className="prediction-result">
//                     <h3>Prediction: <span>{result.prediction}</span></h3>
//                     <p>Based on your symptoms, your chance of having PCOS is : <span>{result.probability.toFixed(4)}</span></p>
//                     <button className="submit-btn" style={{ marginTop: "20px" }} onClick={handleRecommendations}>
//                         Get Recommendations
//                     </button>

//                     {recommendation && (
//                         <div className="recommendation-box">
//                             <h4>Diet & Exercise Recommendations:</h4>
//                             <pre className="recommendation-text">{recommendation}</pre>
//                             <div className="recommendation-buttons">
//                                 {recommendedVideos.length > 0 &&
//                                     <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>
//                                 }
//                                 {recommendedDiets.length > 0 &&
//                                     <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>
//                                 }
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             )}

//             {showExerciseModal && (
//                 <div className="modal">
//                     <div className="modal-content">
//                         <span className="close" onClick={() => setShowExerciseModal(false)}>&times;</span>
//                         <h2>Recommended Exercises</h2>
//                         <div className="video-container">
//                             {recommendedVideos.map(video => (
//                                 <div key={video.src}>
//                                     <h4>{video.title}</h4>
//                                     <video controls width="100%">
//                                         <source src={video.src} type="video/mp4" />
//                                         Your browser does not support the video tag.
//                                     </video>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {showDietModal && (
//                 <div className="modal">
//                     <div className="modal-content">
//                         <span className="close" onClick={() => setShowDietModal(false)}>&times;</span>
//                         <h2>Recommended Diet Ideas</h2>
//                         <div className="image-container">
//                             {recommendedDiets.map(diet => (
//                                 <div key={diet.url}>
//                                     <img src={diet.url} alt={diet.title} />
//                                     <p>{diet.title}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}
//             <Footer />
//         </div>
//     );
// };

// export default Pcos;

// import React, { useState } from 'react';
// import '../styles/pcos.css';
// import Footer from "../layout/Footer";
// import Header from "../layout/Header";
// import axios from 'axios';

// const exerciseVideoMap = {
//   'Alternating Reverse Lunges': '/videos/Alternating Reverse Lunges.mp4',
//   'Alternating Side Lunge': '/videos/Alternating Side Lunge.mp4',
//   'Ardha Bhekasana': '/videos/Ardha Bhekasana.mp4',
//   'Burpee': '/videos/Burpee.mp4',
//   'Cat-Cow Pose': '/videos/Cat-Cow Pose.mp4',
//   'Crunches': '/videos/Crunches.mp4',
//   'Cycling': '/videos/Cycling.mp4',
//   'Dancing Sugarcane': '/videos/Dancing Sugarcane.mp4',
//   'Eka Pada Setu Bandhasana': '/videos/Eka Pada Setu Bandhasana.mp4',
//   'Forearm Plank with Leg Raises': '/videos/Forearm Plank with Leg Raises.mp4',
//   'High Knees': '/videos/High Knees.mp4',
//   'Isometric Squat Hold': '/videos/Isometric Squat Hold with a Ball Catch.mp4',
//   'Leg Raises': '/videos/Leg Raises.mp4',
//   'Mountain Climbers': '/videos/Mountain Climbers.mp4',
//   'Plank Up-Downs': '/videos/Plank Up-Downs.mp4',
//   'Push-up': '/videos/Push-up.mp4',
//   'Side Leg Lifts': '/videos/Side Leg Lifts.mp4',
//   'Single-Leg Glute Bridge': '/videos/Single-Leg Glute Bridge.mp4',
//   'Sit-up': '/videos/Sit-up.mp4',
//   'Skandasana': '/videos/Skandasana.mp4',
//   'Squat Pulses': '/videos/Squat Pulses.mp4',
//   'Squat': '/videos/Squat.mp4',
//   'Tadasana': '/videos/Tadasana.mp4',
//   'Trikonasana': '/videos/Trikonasana.mp4',
//   'Urdhva Hastasana': '/videos/Urdhva Hastasana.mp4',
//   'Utkatasana': '/videos/Utkatasana.mp4',
//   'Virabhadrasana I': '/videos/Virabhadrasana I.mp4',
//   'Virabhadrasana II': '/videos/Virabhadrasana II.mp4',
//   'Vrksasana': '/videos/Vrksasana.mp4',
//   'Walking on a treadmill': '/videos/Walking on a treadmill.mp4',
//   'Brisk Walking': '/videos/Walking on a treadmill.mp4',
//   'Yoga': '/videos/Urdhva Hastasana.mp4',
//   'Meditation': '/videos/Tadasana.mp4'
// };

// const dietImageMap = {
//   'Oatmeal': { url: '/images/oatmeal.png', title: 'Oatmeal' },
//   'Almonds': { url: '/images/almonds.png', title: 'Almonds' },
//   'Chia seeds': { url: '/images/chia-seeds.png', title: 'Chia Seeds' },
//   'Berries': { url: '/images/berries.png', title: 'Mixed Berries' },
//   'Grilled chicken': { url: '/images/grilled-chicken.png', title: 'Grilled Chicken' },
//   'Quinoa': { url: '/images/quinoa.png', title: 'Quinoa' },
//   'Spinach': { url: '/images/spinach.png', title: 'Spinach' },
//   'Baked salmon': { url: '/images/baked-salmon.png', title: 'Baked Salmon' },
//   'Sweet potatoes': { url: '/images/sweet-potatoes.png', title: 'Sweet Potatoes' },
//   'Broccoli': { url: '/images/broccoli.png', title: 'Broccoli' },
//   'Greek yogurt': { url: '/images/greek-yogurt.png', title: 'Greek Yogurt' },
//   'Walnuts': { url: '/images/walnuts.png', title: 'Walnuts' },
//   'Apple': { url: '/images/apple.png', title: 'Apple' },
//   'Almond butter': { url: '/images/almond-butter.png', title: 'Almond Butter' },
//   'Eggplant': { url: '/images/eggplant.png', title: 'Eggplant' },
//   'Okra': { url: '/images/okra.png', title: 'Ladyfinger (Okra)' }
// };

// const Pcos = () => {
//   const [formData, setFormData] = useState({
//     follicle_r: '', follicle_l: '',  amh: '',hair_growth: '',
//     skin_darkening: '', weight_gain: '', cycle: '',
//     fast_food: '', pimples: '',
//     weight: '', medical_history: ''
//   });

//   const [result, setResult] = useState(null);
//   const [recommendation, setRecommendation] = useState("");
//   const [recommendedVideos, setRecommendedVideos] = useState([]);
//   const [recommendedDiets, setRecommendedDiets] = useState([]);
//   const [showExerciseModal, setShowExerciseModal] = useState(false);
//   const [showDietModal, setShowDietModal] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({ ...prevData, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = Object.keys(formData).reduce((acc, key) => {
//         if (key === 'medical_history') acc[key] = formData[key];
//         else acc[key] = isNaN(parseFloat(formData[key])) ? 0 : parseFloat(formData[key]);
//         return acc;
//       }, {});

//       const response = await axios.post("http://127.0.0.1:8001/predict/", payload);
//       setResult(response.data);
//       setRecommendation("");
//       setRecommendedVideos([]);
//       setRecommendedDiets([]);
//     } catch (error) {
//       console.error("Prediction error:", error);
//       alert("Error during prediction.");
//     }
//   };

//   const parseRecommendations = (text) => {
//     const lowerText = text.toLowerCase();
//     const videos = [];
//     for (const key in exerciseVideoMap) {
//       if (lowerText.includes(key.toLowerCase())) videos.push({ title: key, src: exerciseVideoMap[key] });
//     }
//     setRecommendedVideos(videos);

//     const diets = [];
//     const added = new Set();
//     for (const key in dietImageMap) {
//       if (lowerText.includes(key.toLowerCase())) {
//         const d = dietImageMap[key];
//         if (!added.has(d.title)) {
//           diets.push(d);
//           added.add(d.title);
//         }
//       }
//     }
//     setRecommendedDiets(diets);
//   };

//   const handleRecommendations = async () => {
//     try {
//       const res = await axios.post("http://127.0.0.1:8001/recommend/", {
//         symptoms: JSON.stringify(result.user_responses),
//         medical_history: result.user_responses.medical_history
//       });
//       const recommendationText = res.data.recommendation;
//       setRecommendation(recommendationText);
//       parseRecommendations(recommendationText);
//     } catch (err) {
//       console.error("Recommendation error:", err);
//       setRecommendation("Error fetching recommendations.");
//     }
//   };

//   return (
//     <div className="pcos-prediction-page">
//       <Header />
//       <h2>PCOS Prediction</h2>

//       <form onSubmit={handleSubmit} className="pcos-form">
//         {/* Numeric Inputs */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Follicle_r</label>
//           <input type="number" name="follicle_r" value={formData.follicle_r}
//             onChange={handleChange} placeholder="No. of follicles in your right ovary. Get this checked through a pelvic ultrasound." required className="form-input" />
//         </div>

//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Follicle_l</label>
//           <input type="number" name="follicle_l" value={formData.follicle_l}
//             onChange={handleChange} placeholder="No. of follicles in your left ovary. Get this checked through a pelvic ultrasound." required className="form-input" />
//         </div>

//         {/* AMH */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>AMH (Anti-Müllerian Hormone)</label>
//           <input type="number" step="0.1" name="amh" value={formData.amh}
//             onChange={handleChange} placeholder="Hormone level checked from blood test" className="form-input" required />
          
//         </div>
//         {/* Symptoms Section */}
// {[
//   { key: 'hair_growth', label: 'Hair Growth', description: <small style={{ color: "#888" }}>Extra hair on body</small>},
//   { key: 'skin_darkening', label: 'Skin Darkening', description:  <small style={{ color: "#888" }}>Dark patches on neck or underarms </small> },
//   { key: 'weight_gain', label: 'Weight Gain', description: <small style={{ color: "#888" }}>Recent unexplained weight gain</small> },
//   { key: 'pimples', label: 'Pimples' }
// ].map(({ key, label, description, options }) => (
//   <div className="form-group symptom-box" key={key}>
//     <label style={{ fontWeight: "700", fontSize: "15px" }}>{label}</label>
//     {description && (
//       <div className="symptom-description">{description}</div>
//     )}
//     <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "5px" }}>
//       {options
//         ? options.map(opt => (
//             <label key={opt}>
//               <input
//                 type="radio"
//                 name={key}
//                 value={opt.toLowerCase()}
//                 checked={formData[key] === opt.toLowerCase()}
//                 onChange={handleChange}
//               /> {opt}
//             </label>
//           ))
//         : ["Yes", "No"].map(opt => (
//             <label key={opt}>
//               <input 
//                 type="radio"
//                 name={key}
//                 value={opt === "Yes" ? "1" : "0"}
//                 checked={formData[key] === (opt === "Yes" ? "1" : "0")}
//                 onChange={handleChange}
//               /> {opt}
//             </label>
//           ))
//       }
//     </div>
//   </div>
// ))}


//         {/* Cycle */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Cycle Regularity</label>
//           <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "5px" }}>
//             <label><input type="radio" name="cycle" value="1"
//               checked={formData.cycle === "1"} onChange={handleChange} /> Regular</label>
//             <label><input type="radio" name="cycle" value="0"
//               checked={formData.cycle === "0"} onChange={handleChange} /> Irregular</label>
//           </div>
//         </div>

//         {/* Dropdown for Fast Food */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Fast Food Consumption</label>
//           <select name="fast_food" value={formData.fast_food} onChange={handleChange} className="form-input" required>
//             <option value="">Select</option>
//             <option value="3">Daily</option>
//             <option value="2">Sometimes</option>
//             <option value="1">Rarely</option>
//             <option value="0">Never</option>
//           </select>
//         </div>

        

//         {/* Weight */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Weight</label>
//           <input type="number" name="weight" value={formData.weight}
//             onChange={handleChange} placeholder="Enter your weight (kg)" required className="form-input" />
//         </div>

//         {/* Medical history */}
//         <div className="form-group">
//           <label style={{ fontWeight: "700", fontSize: "15px" }}>Medical History</label>
//           <textarea name="medical_history" rows="3" value={formData.medical_history}
//             onChange={handleChange} placeholder="e.g., Thyroid, Diabetes, etc."
//             className="form-input" />
//         </div>

//         <div className="form-actions">
//           <button type="submit" className="submit-btn">Predict</button>
//         </div>
//       </form>

//       {result && (
//         <div className="prediction-result">
//           <h3>Prediction: <span>{result.prediction}</span></h3>
//           <p>Based on your symptoms, your chance of having PCOS is: <span>{result.probability.toFixed(4)}</span></p>

//           <button className="submit-btn" style={{ marginTop: "20px" }} onClick={handleRecommendations}>
//             Get Recommendations
//           </button>

//           {recommendation && (
//             <div className="recommendation-box">
//               <h4>Diet & Exercise Recommendations:</h4>
//               <pre className="recommendation-text">{recommendation}</pre>
//               <div className="recommendation-buttons">
//                 {recommendedVideos.length > 0 &&
//                   <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>}
//                 {recommendedDiets.length > 0 &&
//                   <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Modals */}
//       {showExerciseModal && (
//         <div className="modal">
//           <div className="modal-content">
//             <span className="close" onClick={() => setShowExerciseModal(false)}>&times;</span>
//             <h2>Recommended Exercises</h2>
//             <div className="video-container">
//               {recommendedVideos.map(video => (
//                 <div key={video.src}>
//                   <h4>{video.title}</h4>
//                   <video controls width="100%">
//                     <source src={video.src} type="video/mp4" />
//                     Your browser does not support the video tag.
//                   </video>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {showDietModal && (
//         <div className="modal">
//           <div className="modal-content">
//             <span className="close" onClick={() => setShowDietModal(false)}>&times;</span>
//             <h2>Recommended Diet Ideas</h2>
//             <div className="image-container">
//               {recommendedDiets.map(diet => (
//                 <div key={diet.url}>
//                   <img src={diet.url} alt={diet.title} />
//                   <p>{diet.title}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </div>
//   );
// };

// export default Pcos;
import React, { useState } from 'react';
import '../styles/pcos.css';
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import axios from 'axios';

const formFields = [
    { name: 'follicle_r', label: 'Follicle No. (R)', type: 'number' },
    { name: 'follicle_l', label: 'Follicle No. (L)', type: 'number' },
    { name: 'hair_growth', label: 'Hair Growth', type: 'radio', options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }] },
    { name: 'skin_darkening', label: 'Skin Darkening', type: 'radio', options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }] },
    { name: 'weight_gain', label: 'Weight Gain', type: 'radio', options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }] },
    { name: 'cycle', label: 'Menstrual Cycle', type: 'radio', options: [{ label: 'Irregular', value: 1 }, { label: 'Regular', value: 0 }] },
    { name: 'fast_food', label: 'Fast Food Consumption', type: 'select', options: [
        { label: 'Select Frequency', value: '' },
        { label: 'Never', value: 0 },
        { label: 'Rarely', value: 0.33 },
        { label: 'Occasionally', value: 0.66 },
        { label: 'Frequently', value: 1 }
    ]},
    { name: 'amh', label: 'AMH (ng/mL)', type: 'number' },
    { name: 'pimples', label: 'Pimples', type: 'radio', options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }] },
    { name: 'weight', label: 'Weight (Kg)', type: 'number' },
    { name: 'medical_history', label: 'Medical History', type: 'textarea' }
];

const exerciseVideoMap = {
    'Alternating Reverse Lunges': '/videos/Alternating Reverse Lunges.mp4',
    'Alternating Side Lunge': '/videos/Alternating Side Lunge.mp4',
    'Ardha Bhekasana': '/videos/Ardha Bhekasana.mp4',
    'Burpee': '/videos/Burpee.mp4',
    'Cat-Cow Pose': '/videos/Cat-Cow Pose.mp4',
    'Crunches': '/videos/Crunches.mp4',
    'Cycling': '/videos/Cycling.mp4',
    'Dancing Sugarcane': '/videos/Dancing Sugarcane.mp4',
    'Eka Pada Setu Bandhasana': '/videos/Eka Pada Setu Bandhasana.mp4',
    'Forearm Plank with Leg Raises': '/videos/Forearm Plank with Leg Raises.mp4',
    'High Knees': '/videos/High Knees.mp4',
    'Isometric Squat Hold': '/videos/Isometric Squat Hold with a Ball Catch.mp4',
    'Leg Raises': '/videos/Leg Raises.mp4',
    'Mountain Climbers': '/videos/Mountain Climbers.mp4',
    'Plank Up-Downs': '/videos/Plank Up-Downs.mp4',
    'Push-up': '/videos/Push-up.mp4',
    'Side Leg Lifts': '/videos/Side Leg Lifts.mp4',
    'Single-Leg Glute Bridge': '/videos/Single-Leg Glute Bridge.mp4',
    'Sit-up': '/videos/Sit-up.mp4',
    'Skandasana': '/videos/Skandasana.mp4',
    'Squat Pulses': '/videos/Squat Pulses.mp4',
    'Squat': '/videos/Squat.mp4',
    'Tadasana': '/videos/Tadasana.mp4',
    'Trikonasana': '/videos/Trikonasana.mp4',
    'Urdhva Hastasana': '/videos/Urdhva Hastasana.mp4',
    'Utkatasana': '/videos/Utkatasana.mp4',
    'Virabhadrasana I': '/videos/Virabhadrasana I.mp4',
    'Virabhadrasana II': '/videos/Virabhadrasana II.mp4',
    'Vrksasana': '/videos/Vrksasana.mp4',
    'Walking on a treadmill': '/videos/Walking on a treadmill.mp4',
    'Brisk Walking': '/videos/Walking on a treadmill.mp4',
    'Yoga': '/videos/Urdhva Hastasana.mp4',
    'Meditation': '/videos/Tadasana.mp4'
};

const dietImageMap = {
  'Oatmeal': '/images/oatmeal.png',
  'Almonds': '/images/almonds.png',
  'Chia seeds': '/images/chia-seeds.png',
  'Berries': '/images/berries.png',
  'Grilled chicken': '/images/grilled-chicken.png',
  'Quinoa': '/images/quinoa.png',
  'Spinach': '/images/spinach.png',
  'Baked salmon': '/images/baked-salmon.png',
  'Sweet potatoes': '/images/sweet-potatoes.png',
  'Broccoli': '/images/broccoli.png',
  'Greek yogurt': '/images/greek-yogurt.png',
  'Walnuts': '/images/walnuts.png',
  'Apple': '/images/apple.png',
  'Almond butter': '/images/almond-butter.png',
  'Eggplant': '/images/eggplant.png',
  'Okra': '/images/okra.png'
};

const symptomDescriptions = {
    follicle_r: "Number of follicles in the right ovary — measured via pelvic ultrasound. A count of 12 or more may indicate PCOS.",
    follicle_l: "Number of follicles in the left ovary — measured via pelvic ultrasound. A higher count suggests possible PCOS.",
    amh: "Anti-Müllerian Hormone level — checked through a blood test. Higher levels (above 4.5 ng/mL) are often seen in PCOS cases.",
    hair_growth: "Unwanted facial or body hair growth due to hormonal imbalance.",
    skin_darkening: "Dark patches on skin (neck, armpits) often linked to insulin resistance.",
    weight_gain: "Rapid or unexplained weight gain common with hormonal imbalance.",
    cycle: "Menstrual cycle irregularities or missed periods.",
    fast_food: "Frequency of consuming processed or high-fat fast food.",
    pimples: "Acne or oily skin resulting from hormonal imbalance.",
    weight: "Your body weight in kilograms.",
    medical_history: "Any previous diagnosis, medications, or family history."
};

const Pcos = () => {
    const [formData, setFormData] = useState({
        follicle_r: '', follicle_l: '', amh: '', hair_growth: '', skin_darkening: '',
        weight_gain: '', cycle: '', fast_food: '', pimples: '',
        weight: '', medical_history: ''
    });

    const [result, setResult] = useState(null);
    const [recommendation, setRecommendation] = useState("");
    const [recommendedVideos, setRecommendedVideos] = useState([]);
    const [recommendedDiets, setRecommendedDiets] = useState([]);
    const [showExerciseModal, setShowExerciseModal] = useState(false);
    const [showDietModal, setShowDietModal] = useState(false);
    const [selectedDiet, setSelectedDiet] = useState(null);
    const [loadingRecommendations, setLoadingRecommendations] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = Object.keys(formData).reduce((acc, key) => {
                acc[key] = key === 'medical_history'
                    ? formData[key]
                    : isNaN(parseFloat(formData[key])) ? 0 : parseFloat(formData[key]);
                return acc;
            }, {});
            const response = await axios.post("http://127.0.0.1:8001/predict/", payload);
            setResult(response.data);
            setRecommendation("");
            setRecommendedVideos([]);
            setRecommendedDiets([]);
        } catch (error) {
            console.error("Prediction error:", error);
            alert("Error during prediction.");
        }
    };

    const parseRecommendations = (text) => {
        const lines = text.split('\n');
        const videos = [];
        const diets = [];
        const addedVideos = new Set();
        const addedDiets = new Set();

        lines.forEach(line => {
            Object.keys(exerciseVideoMap).forEach(key => {
                if (line.toLowerCase().includes(key.toLowerCase()) && !addedVideos.has(key)) {
                    const parts = line.split('|');
                    const duration = parts[1] ? parts[1].trim() : "Recommended";
                    const timeOfDay = parts[2] ? parts[2].trim() : "Anytime";
                    videos.push({ title: key, src: exerciseVideoMap[key], duration, time: timeOfDay });
                    addedVideos.add(key);
                }
            });
            Object.keys(dietImageMap).forEach(key => {
                if (line.toLowerCase().includes(key.toLowerCase()) && !addedDiets.has(key)) {
                    diets.push({ title: key, url: dietImageMap[key], description: line });
                    addedDiets.add(key);
                }
            });
        });

        setRecommendedVideos(videos);
        setRecommendedDiets(diets);
    };

    const handleRecommendations = async () => {
        setLoadingRecommendations(true);
        try {
            const res = await axios.post("http://127.0.0.1:8001/recommend/", {
                symptoms: JSON.stringify(result.user_responses),
                medical_history: result.user_responses.medical_history
            });
            const text = res.data.recommendation;
            setRecommendation(text);
            parseRecommendations(text);
        } catch (err) {
            console.error("Recommendation error:", err);
            setRecommendation("Error fetching recommendations.");
        }
        setLoadingRecommendations(false);
    };

    const renderField = (field) => {
        if (field.type === 'radio') {
            return (
                <div className="radio-group" style={{ display: 'flex', gap: '15px' }}>
                    {field.options.map((opt) => (
                        <label key={opt.label} style={{ fontWeight: 'normal', cursor: 'pointer' }}>
                            <input
                                type="radio"
                                name={field.name}
                                value={opt.value}
                                checked={parseFloat(formData[field.name]) === opt.value}
                                onChange={handleChange}
                                style={{ marginRight: '5px' }}
                            />
                            {opt.label}
                        </label>
                    ))}
                </div>
            );
        }
        if (field.type === 'select') {
            return (
                <select name={field.name} value={formData[field.name]} onChange={handleChange} className="form-input" required>
                    {field.options.map(opt => <option key={opt.label} value={opt.value}>{opt.label}</option>)}
                </select>
            );
        }
        if (field.type === 'textarea') {
            return <textarea name={field.name} value={formData[field.name]} onChange={handleChange} placeholder={field.label} className="form-input" required rows="3" />;
        }
        return <input type="number" name={field.name} value={formData[field.name]} onChange={handleChange} placeholder={field.label} className="form-input" required step="any" />;
    };

    return (
        <div className="pcos-prediction-page">
            <Header />
            <h2>PCOS Prediction</h2>

            <form onSubmit={handleSubmit} className="pcos-form">
                {formFields.map((field) => (
                    <div className="form-group" key={field.name}>
                        <label htmlFor={field.name} className="form-label">{field.label}</label>
                        {renderField(field)}
                        {symptomDescriptions[field.name] && (
                            <p className="description-text" style={{ fontSize: "0.9rem", color: "#c2185b", background: "#ffe4ec", padding: "8px 12px", borderRadius: "6px", marginTop: "6px", lineHeight: "1.4" }}>
                                {symptomDescriptions[field.name]}
                            </p>
                        )}
                    </div>
                ))}

                <div className="form-actions">
                    <button type="submit" className="submit-btn">Predict</button>
                </div>
            </form>

            {result && (
                <div className="prediction-result">
                    <h3>Prediction: <span>{result.prediction}</span></h3>
                    <p>Based on your symptoms, Your chance of having PCOS is: <span>{result.probability.toFixed(4)}</span></p>
                    <button className="submit-btn" onClick={handleRecommendations} style={{ marginTop: '20px' }}>Get Recommendations</button>

{loadingRecommendations && (
  <div className="recommendation-box loading-box">
    <div className="spinner"></div>
    <p>Recommendations in progress...</p>
  </div>
)}


                    {recommendation && !loadingRecommendations && (
                        <div className="recommendation-box" id="recommendation-box">
                            <h4>Diet & Exercise Recommendations:</h4>
                            <div className="recommendation-text">
                                {recommendation.split(/\n+/).map((line, idx) => {
                                    if (/^Diet:/i.test(line)) return <h4 key={idx}><strong>1. Diet</strong></h4>;
                                    if (/^Exercise:/i.test(line)) return <h4 key={idx}><strong>2. Exercise</strong></h4>;
                                    if (/^Lifestyle Tips:/i.test(line)) return <h4 key={idx}><strong>3. Lifestyle Tips</strong></h4>;
                                    if (/^-\s*/.test(line)) return <p key={idx} style={{ marginLeft: '15px' }}>{line.replace(/^- /, '• ')}</p>;
                                    return <p key={idx}>{line}</p>;
                                })}
                            </div>

                            <div className="recommendation-buttons">
                                {recommendedVideos.length > 0 && <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>}
                                {recommendedDiets.length > 0 && <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>}

                                {/* Download Button */}
                                <button
                                    className="recommendation-btn"
                                    onClick={() => {
                                        const element = document.createElement("a");
                                        const file = new Blob([recommendation], { type: "text/plain" });
                                        element.href = URL.createObjectURL(file);
                                        element.download = "PCOS_Recommendations.txt";
                                        document.body.appendChild(element);
                                        element.click();
                                    }}
                                >
                                    Download
                                </button>

                                {/* Print Button */}
                                <button
                                    className="recommendation-btn"
                                    onClick={() => {
                                        const printContents = document.getElementById("recommendation-box").innerHTML;
                                        const newWindow = window.open("", "_blank", "width=800,height=600");
                                        newWindow.document.write("<html><head><title>PCOS Recommendations</title></head><body>");
                                        newWindow.document.write(printContents);
                                        newWindow.document.write("</body></html>");
                                        newWindow.document.close();
                                        newWindow.focus();
                                        newWindow.print();
                                        newWindow.close();
                                    }}
                                >
                                    Print
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Exercise Modal */}
            {showExerciseModal && (
                <div className="modal">
                    <div className="modal-content">
                        <span className="close" onClick={() => setShowExerciseModal(false)}>&times;</span>
                        <h2>Recommended Exercises</h2>
                        <div className="video-container">
                            {recommendedVideos.map((video, idx) => (
                                <div key={`${video.src}-${idx}`} className="video-item" style={{ marginBottom: '20px' }}>
                                    <h4>{video.title}</h4>
                                    <div style={{ backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '5px', marginBottom: '10px', fontSize: '0.9rem' }}>
                                        <strong>Duration/Reps:</strong> {video.duration} <br />
                                        <strong>Best Time:</strong> {video.time}
                                    </div>
                                    <video controls width="100%"><source src={video.src} type="video/mp4" />Your browser does not support the video tag.</video>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Diet Modal */}
            {showDietModal && (
                <div className="modal">
                    <div className="modal-content">
                        <span className="close" onClick={() => setShowDietModal(false)}>&times;</span>
                        <h2>Recommended Diet Ideas</h2>
                        <div className="image-container">
                            {recommendedDiets.map((diet, idx) => (
                                <div key={`${diet.url}-${idx}`} className="diet-item">
                                    <img src={diet.url} alt={diet.title} onClick={() => setSelectedDiet(diet)} style={{ cursor: 'pointer' }} />
                                    <p>{diet.title}</p>
                                </div>
                            ))}
                        </div>

                        {selectedDiet && (
                            <div className="diet-description-popup">
                                <div className="popup-content">
                                    <span className="close" onClick={() => setSelectedDiet(null)}>&times;</span>
                                    <h3>{selectedDiet.title}</h3>
                                    <p>{selectedDiet.description}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Pcos;
