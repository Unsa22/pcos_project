// import React, { useState } from 'react';
// import '../styles/wellness.css';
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
// const defaultMenarcheDiets = [
//   { url: '/images/spinach.png', title: 'Iron-Rich Foods' },
//   { url: '/images/almonds.png', title: 'Healthy Fats & Magnesium' },
//   { url: '/images/apple.png', title: 'Fruits' },
//   { url: '/images/oatmeal.png', title: 'Complex Carbs' },
// ];

// const symptomDescriptions = {
//   age: "Enter your current age in years.",
//   irregularPeriods: "Irregular or missed periods can be common during early menarche but may also signal hormonal imbalance.",
//   cramps: "Cramping or abdominal pain during periods due to uterine contractions.",
//   moodSwings: "Sudden changes in mood caused by hormonal fluctuations.",
//   fatigue: "Feeling low energy or tiredness — often linked to iron deficiency or hormonal changes.",
//   medical_history: "Include details like existing conditions, medications, or family history."
// };

// const Menarche = () => {
//   const [formData, setFormData] = useState({
//     age: '', irregularPeriods: false, moodSwings: false, cramps: false, fatigue: false, medical_history: ''
//   });
//   const [recommendation, setRecommendation] = useState(null);
//   const [recommendedVideos, setRecommendedVideos] = useState([]);
//   const [recommendedDiets, setRecommendedDiets] = useState([]);
//   const [showExerciseModal, setShowExerciseModal] = useState(false);
//   const [showDietModal, setShowDietModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
//   };

//    const parseRecommendations = (text) => {
//         const lines = text.split('\n'); 
//         const videos = [];
//         const seenVideos = new Set(); 

//         const sortedKeys = Object.keys(exerciseVideoMap).sort((a, b) => b.length - a.length);

//         lines.forEach(line => {
//             const lowerLine = line.toLowerCase();
//             for (const key of sortedKeys) {
//                 if (lowerLine.includes(key.toLowerCase())) {
//                     if (!seenVideos.has(key)) {
//                         const parts = line.split('|');
//                         const duration = parts[1] ? parts[1].trim() : "Recommended";
//                         const timeOfDay = parts[2] ? parts[2].trim() : "Anytime";
// videos.push({ 
//     title: key, 
//     src: exerciseVideoMap[key],  // React public folder ke liye
//     duration: duration,
//     time: timeOfDay
// });

//                         seenVideos.add(key);
//                     }
//                     break; 
//                 }
//             }
//         });
//         setRecommendedVideos(videos);

//         const diets = [];
//         const addedTitles = new Set();
//         for (const key in dietImageMap) {
//             if (text.toLowerCase().includes(key.toLowerCase())) {
//                 const dietItem = dietImageMap[key]; 
//                 if (!addedTitles.has(dietItem.title)) {
//                     diets.push(dietItem);
//                     addedTitles.add(dietItem.title);
//                 }
//             }
//         }
//         setRecommendedDiets(diets);
//     };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setRecommendation(null);

//     const symptoms = Object.keys(formData)
//       .filter(key => typeof formData[key] === "boolean" && formData[key])
//       .join(", ") || "No major symptoms";

//     try {
//       const res = await axios.post("http://localhost:8001/recommend/", {
//         symptoms: `Menarche related symptoms: ${symptoms}`,
//         medical_history: formData.medical_history
//       });

//       const recommendationText = res.data.recommendation;
//       setRecommendation(recommendationText);
//       parseRecommendations(recommendationText);
//     } catch (error) {
//       console.error("Error fetching recommendation:", error);
//       setRecommendation("Sorry, we could not fetch recommendations at this time.");
//       setRecommendedVideos([]);
//       setRecommendedDiets([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="wellness-page">
//       <Header/>
//       <h2>Menarche Wellness Guide</h2>

//       <form onSubmit={handleSubmit} className="wellness-form">
//         <div className="form-group">
//           <label>Age:</label>
//           <input type="number" name="age" value={formData.age} onChange={handleChange} required />
//           <p className="desc-text">{symptomDescriptions.age}</p>
//         </div>

//         <div className="checkbox-section">
//           {['irregularPeriods', 'cramps', 'moodSwings', 'fatigue'].map(symptom => (
//             <div className="form-group" key={symptom}>
//               <label>
//                 <input
//                   type="checkbox"
//                   name={symptom}
//                   checked={formData[symptom]}
//                   onChange={handleChange}
//                 />{' '}
//                 {symptom.charAt(0).toUpperCase() + symptom.slice(1).replace(/([A-Z])/g, ' $1')}
//               </label>
//               <p className="desc-text">{symptomDescriptions[symptom]}</p>
//             </div>
//           ))}
//         </div>

//         <div className="form-group">
//           <label>Medical History:</label>
//           <textarea
//             name="medical_history"
//             value={formData.medical_history}
//             onChange={handleChange}
//             placeholder="Enter relevant medical history"
//           />
//           <p className="desc-text">{symptomDescriptions.medical_history}</p>
//         </div>

//         <div className='form-actions'>
//           <button type="submit">Get Recommendations</button>
//         </div>
//       </form>

//       {loading && <p className="loading-text">Recommendation in progress...</p>}

//       {recommendation && !loading && (
//         <div className="recommendation">
//           <h3>Personalized Recommendation</h3>
//           <pre>{recommendation}</pre>
//           <div className="recommendation-buttons">
//             <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>
//             <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>
//           </div>
//         </div>
//       )}

//   {showExerciseModal && (
//                 <div className="modal">
//                     <div className="modal-content">
//                         <span className="close" onClick={() => setShowExerciseModal(false)}>&times;</span>
//                         <h2>Recommended Exercises</h2>
//                         <div className="video-container">
//                             {recommendedVideos.map((video, idx) => (
//                                 <div key={`${video.src}-${idx}`} className="video-item" style={{ marginBottom: "20px" }}>
//                                     <h4>{video.title}</h4>
                                    
//                                     <div style={{ 
//                                         backgroundColor: '#f0f0f0', 
//                                         padding: '10px', 
//                                         borderRadius: '5px', 
//                                         marginBottom: '10px',
//                                         fontSize: '0.9rem' 
//                                     }}>
//                                         <strong>Duration/Reps:</strong> {video.duration} <br/>
//                                         <strong>Best Time:</strong> {video.time}
//                                     </div>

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

//       {showDietModal && (
//         <div className="modal">
//           <div className="modal-content">
//             <span className="close" onClick={() => setShowDietModal(false)}>&times;</span>
//             <h2>Recommended Diet Ideas</h2>
//             <div className="image-container">
//               {(recommendedDiets.length > 0 ? recommendedDiets : defaultMenarcheDiets).map(diet => (
//                 <div key={diet.url}><img src={diet.url} alt={diet.title} /><p>{diet.title}</p></div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       <Footer/>
//     </div>
//   );
// };

// export default Menarche;
import React, { useState } from 'react';
import '../styles/wellness.css';
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import axios from 'axios';

// Mapping of exercise videos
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

// Mapping of diet images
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

// Default diet recommendations
const defaultMenarcheDiets = [
  { url: '/images/spinach.png', title: 'Iron-Rich Foods' },
  { url: '/images/almonds.png', title: 'Healthy Fats & Magnesium' },
  { url: '/images/apple.png', title: 'Fruits' },
  { url: '/images/oatmeal.png', title: 'Complex Carbs' },
];

// Symptom descriptions
const symptomDescriptions = {
  age: "Enter your current age in years.",
  irregularPeriods: "Irregular or missed periods can be common during early menarche but may also signal hormonal imbalance.",
  cramps: "Cramping or abdominal pain during periods due to uterine contractions.",
  moodSwings: "Sudden changes in mood caused by hormonal fluctuations.",
  fatigue: "Feeling low energy or tiredness — often linked to iron deficiency or hormonal changes.",
  medical_history: "Include details like existing conditions, medications, or family history."
};

const Menarche = () => {
  const [formData, setFormData] = useState({
    age: '',
    irregularPeriods: false,
    moodSwings: false,
    cramps: false,
    fatigue: false,
    medical_history: ''
  });
  const [recommendation, setRecommendation] = useState(null);
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  const [recommendedDiets, setRecommendedDiets] = useState([]);
  const [selectedDiet, setSelectedDiet] = useState(null);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [showDietModal, setShowDietModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setRecommendation(null);
    setRecommendedVideos([]);
    setRecommendedDiets([]);

    const symptoms = Object.keys(formData)
      .filter(key => typeof formData[key] === "boolean" && formData[key])
      .join(", ") || "No major symptoms";

    try {
      const res = await axios.post("http://localhost:8001/recommend/", {
        symptoms: `Menarche related symptoms: ${symptoms}`,
        medical_history: formData.medical_history
      });
      const recommendationText = res.data.recommendation;
      setRecommendation(recommendationText);
      parseRecommendations(recommendationText);
    } catch (error) {
      console.error("Error fetching recommendation:", error);
      setRecommendation("Sorry, we could not fetch recommendations at this time.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wellness-page">
      <Header/>
      <h2>Menarche Wellness Guide</h2>
      <form onSubmit={handleSubmit} className="wellness-form">
        <div className="form-group">
          <label>Age:</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          <p className="desc-text">{symptomDescriptions.age}</p>
        </div>

        <div className="checkbox-section">
          {['irregularPeriods', 'cramps', 'moodSwings', 'fatigue'].map(symptom => (
            <div className="form-group" key={symptom}>
              <label>
                <input type="checkbox" name={symptom} checked={formData[symptom]} onChange={handleChange} />{' '}
                {symptom.charAt(0).toUpperCase() + symptom.slice(1).replace(/([A-Z])/g, ' $1')}
              </label>
              <p className="desc-text">{symptomDescriptions[symptom]}</p>
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Medical History:</label>
          <textarea
            name="medical_history"
            value={formData.medical_history}
            onChange={handleChange}
            placeholder="Enter relevant medical history"
          />
          <p className="desc-text">{symptomDescriptions.medical_history}</p>
        </div>

        <div className="form-actions">
          <button type="submit">Get Recommendations</button>
        </div>
      </form>

      {loading && <p className="loading-text">Recommendation in progress...</p>}

      {recommendation && !loading && (
        <div className="recommendation" id="recommendation-box">
          <h3>Personalized Recommendation</h3>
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
            <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>
            <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>

            {/* Download Button */}
            <button className="recommendation-btn" onClick={() => {
              const element = document.createElement("a");
              const file = new Blob([recommendation], { type: "text/plain" });
              element.href = URL.createObjectURL(file);
              element.download = "Menarche_Recommendation.txt";
              document.body.appendChild(element);
              element.click();
            }}>Download</button>

            {/* Print Button */}
            <button className="recommendation-btn" onClick={() => {
              const printContents = document.getElementById("recommendation-box").innerHTML;
              const newWindow = window.open("", "_blank", "width=800,height=600");
              newWindow.document.write("<html><head><title>Menarche Recommendations</title></head><body>");
              newWindow.document.write(printContents);
              newWindow.document.write("</body></html>");
              newWindow.document.close();
              newWindow.focus();
              newWindow.print();
              newWindow.close();
            }}>Print</button>
          </div>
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
                <div key={`${video.src}-${idx}`} className="video-item" style={{ marginBottom: "20px" }}>
                  <h4>{video.title}</h4>
                  <div style={{ backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '5px', marginBottom: '10px', fontSize: '0.9rem' }}>
                    <strong>Duration/Reps:</strong> {video.duration} <br/>
                    <strong>Best Time:</strong> {video.time}
                  </div>
                  <video controls width="100%">
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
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
              {(recommendedDiets.length > 0 ? recommendedDiets : defaultMenarcheDiets).map(diet => (
                <div key={diet.url} className="diet-item">
                  <img
                    src={diet.url}
                    alt={diet.title}
                    onClick={() => setSelectedDiet(diet)}
                  />
                  <p>{diet.title}</p>
                </div>
              ))}
            </div>

            {/* Diet Description Popup */}
            {selectedDiet && (
              <div className="diet-description-popup">
                <div className="popup-content">
                  <span className="close" onClick={() => setSelectedDiet(null)}>&times;</span>
                  <h3>{selectedDiet.title}</h3>
                  <p>{selectedDiet.description || "Follow recommended portion and timing as suggested."}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer/>
    </div>
  );
};

export default Menarche;
