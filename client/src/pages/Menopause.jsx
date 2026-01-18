// import React, { useState } from 'react';
// import '../styles/wellness.css';
// import Footer from "../layout/Footer";
// import Header from "../layout/Header";
// import axios from 'axios';

// const exerciseVideoMap = {
//     'Alternating Reverse Lunges.mp4': { title: 'Alternating Reverse Lunges', keywords: ['alternating reverse lunges', 'reverse lunge'] },
//     'Cycling.mp4': { title: 'Cycling', keywords: ['cycling', 'cycle'] },
//     'Leg Raises.mp4': { title: 'Leg Raises', keywords: ['leg raises'] },
//     'Sit-up.mp4': { title: 'Sit-up', keywords: ['sit-up', 'situp'] },
//     'Urdhva Hastasana.mp4': { title: 'Urdhva Hastasana', keywords: ['urdhva hastasana'] },
//     'Alternating Side Lunge.mp4': { title: 'Alternating Side Lunge', keywords: ['alternating side lunge', 'side lunge'] },
//     'Dancing Sugarcane.mp4': { title: 'Dancing Sugarcane', keywords: ['dancing sugarcane'] },
//     'Mountain Climbers.mp4': { title: 'Mountain Climbers', keywords: ['mountain climbers'] },
//     'Skandasana.mp4': { title: 'Skandasana', keywords: ['skandasana'] },
//     'Utkatasana.mp4': { title: 'Utkatasana', keywords: ['utkatasana', 'chair pose'] },
//     'Ardha Bhekasana.mp4': { title: 'Ardha Bhekasana', keywords: ['ardha bhekasana'] },
//     'Eka Pada Setu Bandhasana.mp4': { title: 'Eka Pada Setu Bandhasana', keywords: ['eka pada setu bandhasana', 'bridge pose'] },
//     'Plank Up-Downs.mp4': { title: 'Plank Up-Downs', keywords: ['plank up-downs', 'plank'] },
//     'Squat.mp4': { title: 'Squat', keywords: ['squat'] },
//     'Virabhadrasana II.mp4': { title: 'Virabhadrasana II', keywords: ['virabhadrasana ii', 'warrior ii'] },
//     'Burpee.mp4': { title: 'Burpee', keywords: ['burpee'] },
//     'Forearm Plank with Leg Raises.mp4': { title: 'Forearm Plank with Leg Raises', keywords: ['forearm plank'] },
//     'Push-up.mp4': { title: 'Push-up', keywords: ['push-up', 'pushup'] },
//     'Squat Pulses.mp4': { title: 'Squat Pulses', keywords: ['squat pulses'] },
//     'Virabhadrasana I.mp4': { title: 'Virabhadrasana I', keywords: ['virabhadrasana i', 'warrior i'] },
//     'Cat-Cow Pose.mp4': { title: 'Cat-Cow Pose', keywords: ['cat-cow', 'cat cow'] },
//     'High Knees.mp4': { title: 'High Knees', keywords: ['high knees'] },
//     'Side Leg Lifts.mp4': { title: 'Side Leg Lifts', keywords: ['side leg lifts'] },
//     'Tadasana.mp4': { title: 'Tadasana', keywords: ['tadasana', 'mountain pose'] },
//     'Vrksasana.mp4': { title: 'Vrksasana', keywords: ['vrksasana', 'tree pose'] },
//     'Crunches.mp4': { title: 'Crunches', keywords: ['crunches', 'crunch'] },
//     'Isometric Squat Hold with a Ball Catch.mp4': { title: 'Isometric Squat Hold', keywords: ['isometric squat'] },
//     'Single-Leg Glute Bridge.mp4': { title: 'Single-Leg Glute Bridge', keywords: ['glute bridge'] },
//     'Trikonasana.mp4': { title: 'Trikonasana', keywords: ['trikonasana', 'triangle pose'] },
//     'Walking on a treadmill.mp4': { title: 'Walking', keywords: ['walking on a treadmill', 'brisk walking', 'walking'] }
// };

// const dietImageMap = {
//     'almond-butter.png': { title: 'Almond Butter', keywords: ['almond butter'] },
//     'apple.png': { title: 'Apple', keywords: ['apple', 'fruit'] },
//     'berries.png': { title: 'Berries', keywords: ['berries', 'strawberries', 'blueberries', 'raspberries'] },
//     'chia-seeds.png': { title: 'Chia Seeds', keywords: ['chia seeds'] },
//     'greek-yogurt.png': { title: 'Greek Yogurt', keywords: ['yogurt', 'probiotics', 'calcium'] },
//     'oatmeal.png': { title: 'Oatmeal', keywords: ['oatmeal', 'oats', 'grains'] },
//     'quinoa.png': { title: 'Quinoa', keywords: ['quinoa', 'whole grains'] },
//     'sweet-potatoes.png': { title: 'Sweet Potatoes', keywords: ['sweet potatoes', 'potatoes'] },
//     'almonds.png': { title: 'Almonds', keywords: ['almonds', 'nuts'] },
//     'baked-salmon.png': { title: 'Baked Salmon', keywords: ['salmon', 'fish', 'omega-3', 'vitamin d'] },
//     'broccoli.png': { title: 'Broccoli', keywords: ['broccoli', 'vegetables'] },
//     'eggplant.png': { title: 'Eggplant', keywords: ['eggplant', 'aubergine'] },
//     'grilled-chicken.png': { title: 'Grilled Chicken', keywords: ['chicken', 'lean protein'] },
//     'okra.png': { title: 'Okra', keywords: ['okra', 'ladyfinger'] },
//     'spinach.png': { title: 'Spinach', keywords: ['spinach', 'leafy greens', 'iron', 'calcium'] },
//     'walnuts.png': { title: 'Walnuts', keywords: ['walnuts'] },
// };

// const defaultMenopauseDiets = [
//     { url: '/images/spinach.png', title: 'Calcium-Rich Foods' },
//     { url: '/images/baked-salmon.png', title: 'Vitamin D & Omega-3' },
//     { url: '/images/quinoa.png', title: 'Fiber & Whole Grains' },
//     { url: '/images/grilled-chicken.png', title: 'Lean Protein' },
// ];

// const Menopause = () => {
//   const [formData, setFormData] = useState({
//     age: '', hotFlashes: false, sleepIssues: false, anxiety: false, jointPain: false, medical_history: ''
//   });
//   const [recommendation, setRecommendation] = useState(null);
//   const [recommendedVideos, setRecommendedVideos] = useState([]);
//   const [recommendedDiets, setRecommendedDiets] = useState([]);
//   const [showExerciseModal, setShowExerciseModal] = useState(false);
//   const [showDietModal, setShowDietModal] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
//   };

//   const parseRecommendations = (text) => {
//     if (!text) return;
//     const lowercasedText = text.toLowerCase();
    
//     const videos = [];
//     const addedVideoTitles = new Set();
//     for (const videoFile in exerciseVideoMap) {
//         const { title, keywords } = exerciseVideoMap[videoFile];
//         if (keywords.some(key => lowercasedText.includes(key))) {
//             if (!addedVideoTitles.has(title)) {
//                 videos.push({ src: `/videos/${videoFile}`, title: title });
//                 addedVideoTitles.add(title);
//             }
//         }
//     }
//     setRecommendedVideos(videos);

//     const diets = [];
//     const addedDietTitles = new Set();
//     for (const imageFile in dietImageMap) {
//         const { title, keywords } = dietImageMap[imageFile];
//         if (keywords.some(key => lowercasedText.includes(key))) {
//             if (!addedDietTitles.has(title)) {
//                 diets.push({ url: `/images/${imageFile}`, title: title });
//                 addedDietTitles.add(title);
//             }
//         }
//     }
//     setRecommendedDiets(diets);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const symptoms = Object.keys(formData).filter(key => typeof formData[key] === "boolean" && formData[key]).join(", ") || "No major symptoms";
//     try {
//       const res = await axios.post("http://localhost:8001/recommend/", {
//         symptoms: `Menopause related symptoms: ${symptoms}`,
//         medical_history: formData.medical_history
//       });
//       const recommendationText = res.data.recommendation;
//       setRecommendation(recommendationText);
//       parseRecommendations(recommendationText);
//     } catch (error) {
//       console.error("Error fetching recommendation:", error);
//       const mockRecommendation = `- Diet: Focus on foods rich in calcium like spinach and yogurt. Eat fatty fish like salmon.\n- Exercise: Low-impact Walking and Squat are crucial. Cat cow pose is also good.`;
//       setRecommendation(mockRecommendation);
//       parseRecommendations(mockRecommendation);
//     }
//   };

//   return (
//     <div className="wellness-page">
//       <Header/>
//       <h2>Menopause Wellness Guide</h2>
//       <form onSubmit={handleSubmit} className="wellness-form">
//         <div className="form-group">
//           <label>Age:</label>
//           <input type="number" name="age" value={formData.age} onChange={handleChange} required />
//         </div>
//         <div className="checkbox-group">
//           <label><input type="checkbox" name="hotFlashes" checked={formData.hotFlashes} onChange={handleChange} /> Hot Flashes</label>
//           <label><input type="checkbox" name="sleepIssues" checked={formData.sleepIssues} onChange={handleChange} /> Sleep Issues</label>
//           <label><input type="checkbox" name="anxiety" checked={formData.anxiety} onChange={handleChange} /> Anxiety</label>
//           <label><input type="checkbox" name="jointPain" checked={formData.jointPain} onChange={handleChange} /> Joint Pain</label>
//         </div>
//         <div className="form-group">
//           <label>Medical History:</label>
//           <textarea name="medical_history" value={formData.medical_history} onChange={handleChange} placeholder="Enter relevant medical history" />
//         </div>
//         <div className='form-actions'>
//             <button type="submit">Get Recommendations</button>
//         </div>
//       </form>

//       {recommendation && (
//         <div className="recommendation">
//           <h3>Personalized Recommendation</h3>
//           <pre>{recommendation}</pre>
//           <div className="recommendation-buttons">
//               <button className="recommendation-btn" onClick={() => setShowExerciseModal(true)}>Exercise Videos</button>
//               <button className="recommendation-btn" onClick={() => setShowDietModal(true)}>Diet Images</button>
//           </div>
//         </div>
//       )}

//       {showExerciseModal && (
//         <div className="modal">
//             <div className="modal-content">
//                 <span className="close" onClick={() => setShowExerciseModal(false)}>&times;</span>
//                 <h2>Recommended Exercises</h2>
//                 <div className="video-container">
//                     {(recommendedVideos.length > 0 ? recommendedVideos : [{title: "General Wellness", src: "/videos/Walking on a treadmill.mp4"}]).map(video => (
//                         <div key={video.src}><h4>{video.title}</h4><video controls width="100%"><source src={video.src} type="video/mp4" /></video></div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//       )}

//       {showDietModal && (
//         <div className="modal">
//             <div className="modal-content">
//                 <span className="close" onClick={() => setShowDietModal(false)}>&times;</span>
//                 <h2>Recommended Diet Ideas</h2>
//                 <div className="image-container">
//                     {(recommendedDiets.length > 0 ? recommendedDiets : defaultMenopauseDiets).map(diet => (
//                         <div key={diet.url}><img src={diet.url} alt={diet.title} /><p>{diet.title}</p></div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//       )}
//       <Footer/>
//     </div>
//   );
// };

// export default Menopause;
import React, { useState } from 'react';
import '../styles/wellness.css';
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import axios from 'axios';

// Exercise videos mapping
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

// Diet images mapping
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

const Menopause = () => {
  const [formData, setFormData] = useState({
    age: '',
    hotFlashes: false,
    sleepIssues: false,
    anxiety: false,
    jointPain: false,
    medical_history: ''
  });

  const [recommendation, setRecommendation] = useState(null);
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  const [recommendedDiets, setRecommendedDiets] = useState([]);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [showDietModal, setShowDietModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedDiet, setSelectedDiet] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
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

    const symptoms = Object.keys(formData)
      .filter(key => typeof formData[key] === "boolean" && formData[key])
      .join(", ") || "No major symptoms";

    try {
      const res = await axios.post("http://localhost:8001/recommend/", {
        symptoms: `Menopause related symptoms: ${symptoms}`,
        medical_history: formData.medical_history
      });

      const recommendationText = res.data.recommendation;
      setRecommendation(recommendationText);
      parseRecommendations(recommendationText);

    } catch (error) {
      console.error("Error fetching recommendation:", error);

      const mockRecommendation = `- Diet: Focus on foods rich in calcium like spinach and yogurt. Eat fatty fish like salmon.
- Exercise: Low-impact Walking and Squat are crucial. Cat cow pose is also good.`;

      setRecommendation(mockRecommendation);
      parseRecommendations(mockRecommendation);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wellness-page">
      <Header />
      <h2>Menopause Wellness Guide</h2>

      <form onSubmit={handleSubmit} className="wellness-form">
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            placeholder="Enter your current age in years."
          />
        </div>

        <div className="checkbox-section">
          {[
            { name: 'hotFlashes', label: 'Hot Flashes', desc: 'Sudden feelings of warmth, sweating, and redness due to hormonal changes.' },
            { name: 'sleepIssues', label: 'Sleep Issues', desc: 'Trouble sleeping or waking frequently, often linked with night sweats.' },
            { name: 'anxiety', label: 'Anxiety', desc: 'Increased stress or unease caused by hormonal imbalance.' },
            { name: 'jointPain', label: 'Joint Pain', desc: 'Stiffness or discomfort due to reduced estrogen affecting joint health.' }
          ].map(symptom => (
            <div className="form-group" key={symptom.name}>
              <label>
                <input
                  type="checkbox"
                  name={symptom.name}
                  checked={formData[symptom.name]}
                  onChange={handleChange}
                />{' '}
                {symptom.label}
              </label>
              <p className="desc-text">{symptom.desc}</p>
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Medical History:</label>
          <textarea
            name="medical_history"
            value={formData.medical_history}
            onChange={handleChange}
            placeholder="Include details like existing conditions, medications, or family history."
          />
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
            <button
              className="recommendation-btn"
              onClick={() => {
                const element = document.createElement("a");
                const file = new Blob([recommendation], { type: "text/plain" });
                element.href = URL.createObjectURL(file);
                element.download = "Menopause_Recommendation.txt";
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
                newWindow.document.write("<html><head><title>Menopause Recommendations</title></head><body>");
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

      <Footer />
    </div>
  );
};

export default Menopause;
