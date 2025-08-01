// DoctrinesDreams.js
import React, { useState } from 'react';
import './DoctrinesDreams.css';

const DoctrinesDreams = () => {
  const [selectedDoctrine, setSelectedDoctrine] = useState('modi');
  const [activeTab, setActiveTab] = useState('doctrines');
  const [showModal, setShowModal] = useState(false);
  const [selectedLeader, setSelectedLeader] = useState(null);

  // Check if device is mobile
  const isMobile = window.innerWidth <= 768;

  const handleLeaderClick = (key) => {
    if (isMobile) {
      setSelectedLeader(doctrines[key]);
      setShowModal(true);
    } else {
      setSelectedDoctrine(key);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedLeader(null);
  };

  const doctrines = {
    nehru: {
      name: "Nehruvian Non-Alignment",
      period: "1947-1964",
      leader: "Jawaharlal Nehru",
      description: "India's foundational foreign policy doctrine emphasizing independence from Cold War blocs and leadership of the developing world through moral diplomacy and peaceful coexistence.",
      principles: [
        "Non-alignment with power blocs",
        "Panchsheel (Five Principles of Peaceful Coexistence)",
        "Leadership of the Non-Aligned Movement",
        "Support for decolonization and anti-colonialism",
        "Peaceful resolution of conflicts",
        "Bridge between East and West"
      ],
      achievements: [
        "Founded Non-Aligned Movement (1961)",
        "Panchsheel Agreement with China (1954)",
        "Leadership in decolonization movements",
        "Bridge between East and West during Cold War",
        "Advocacy for nuclear disarmament",
        "Support for African and Asian independence"
      ],
      image: "https://res.cloudinary.com/dkplc2mbj/image/upload/v1612161327/jawahar_lal_nehru_843f597724.jpg",
      color: "#1e40af"
    },
    indira: {
      name: "Indira Doctrine",
      period: "1966-1984",
      leader: "Indira Gandhi",
      description: "Assertive foreign policy focusing on regional dominance, strategic autonomy, and strong defense posture during the Cold War era.",
      principles: [
        "Strategic autonomy and independence",
        "Regional leadership and dominance",
        "Nuclear capability development",
        "Strong defense posture",
        "Economic self-reliance",
        "Assertive diplomacy"
      ],
      achievements: [
        "1971 Bangladesh Liberation War",
        "Nuclear test (1974) - Peaceful Nuclear Explosion",
        "Soviet Treaty of Friendship (1971)",
        "Regional power status achievement",
        "Strong stance on Kashmir issue",
        "Leadership in South Asian affairs"
      ],
      image: "https://www.culturalindia.net/iliimages/Indira-Gandhi-ili-50-img-3.jpg",
      color: "#1e40af"
    },
    gujral: {
      name: "Gujral Doctrine",
      period: "1996-1997",
      leader: "I.K. Gujral",
      description: "Neighborhood-first policy emphasizing unilateral concessions to smaller neighbors for regional stability and economic integration.",
      principles: [
        "Unilateral concessions to neighbors",
        "Non-reciprocity principle",
        "Regional cooperation and integration",
        "Economic diplomacy focus",
        "Peaceful resolution of disputes",
        "South Asian solidarity"
      ],
      achievements: [
        "Improved relations with Bangladesh",
        "Enhanced SAARC cooperation",
        "Trade agreements with neighbors",
        "Regional stability focus",
        "Water sharing agreements",
        "Cultural exchange programs"
      ],
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Inder_Kumar_Gujral_%28cropped%29.jpg/1200px-Inder_Kumar_Gujral_%28cropped%29.jpg",
      color: "#1e40af"
    },
    modi: {
      name: "Modi Doctrine",
      period: "2014-Present",
      leader: "Narendra Modi",
      description: "Multi-aligned foreign policy combining strategic partnerships with global leadership aspirations, economic diplomacy, and cultural outreach.",
      principles: [
        "Multi-alignment strategy",
        "Neighborhood First Policy",
        "Act East Policy",
        "SAGAR (Security and Growth for All)",
        "Vasudhaiva Kutumbakam (World is One Family)",
        "Digital diplomacy and soft power"
      ],
      achievements: [
        "Quad Alliance formation and strengthening",
        "G20 Presidency (2023) with 'Vasudhaiva Kutumbakam' theme",
        "Global South leadership and Voice of Global South Summit",
        "Strategic partnerships with major powers",
        "Indo-Pacific vision and engagement",
        "Vaccine Maitri and humanitarian diplomacy"
      ],
      image: "https://assets.weforum.org/sf_account/image/R3R4eoHfLp85f7mMMT_T40V_0v25m7P03F2mJ1ZmfHs.jpg",
      color: "#1e40af"
    }
  };

  const initiatives = [
    {
      name: "Quad Alliance",
      description: "Strategic dialogue between India, US, Japan, and Australia for Indo-Pacific security, maritime cooperation, and technology collaboration.",
      members: ["India", "United States", "Japan", "Australia"],
      focus: "Indo-Pacific security, maritime cooperation, technology, climate action, infrastructure",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
      achievements: [
        "Regular Quad Summits since 2021",
        "Maritime Domain Awareness",
        "COVID-19 vaccine distribution",
        "Critical and emerging technologies",
        "Infrastructure and connectivity"
      ]
    },
    {
      name: "BRICS Partnership",
      description: "Cooperation between Brazil, Russia, India, China, and South Africa for economic cooperation, global governance reform, and sustainable development.",
      members: ["Brazil", "Russia", "India", "China", "South Africa"],
      focus: "Economic cooperation, global governance reform, sustainable development, trade facilitation",
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/BRICS_logo.svg",
      achievements: [
        "New Development Bank (NDB)",
        "Contingent Reserve Arrangement",
        "BRICS Business Council",
        "Expansion to BRICS+",
        "Digital economy cooperation"
      ]
    },
    {
      name: "SCO Membership",
      description: "Shanghai Cooperation Organization for regional security, counter-terrorism, and economic cooperation in Eurasia.",
      members: ["China", "Russia", "India", "Pakistan", "Kazakhstan", "Kyrgyzstan", "Tajikistan", "Uzbekistan"],
      focus: "Regional security, counter-terrorism, economic cooperation, cultural exchange",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/17/Shanghai_Cooperation_Organisation_Logo.svg",
      achievements: [
        "Regional Anti-Terrorist Structure",
        "Economic cooperation agreements",
        "Cultural and educational exchanges",
        "Transport and connectivity projects",
        "Energy cooperation"
      ]
    },
    {
      name: "Act East Policy",
      description: "Enhanced engagement with Southeast Asia and East Asia for economic integration, cultural exchange, and strategic partnerships.",
      focus: "Economic integration, cultural exchange, strategic partnerships, connectivity",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Flag_of_ASEAN.svg",
      achievements: [
        "ASEAN-India Strategic Partnership",
        "Look East to Act East transformation",
        "Connectivity projects",
        "Cultural and educational exchanges",
        "Trade and investment promotion"
      ]
    },
    {
      name: "Neighborhood First Policy",
      description: "Prioritizing relations with immediate neighbors through economic cooperation, connectivity, and people-to-people ties.",
      focus: "Regional cooperation, economic integration, connectivity, cultural ties",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
      achievements: [
        "BBIN Motor Vehicles Agreement",
        "Energy cooperation with neighbors",
        "Digital connectivity initiatives",
        "Disaster management cooperation",
        "Cultural and educational exchanges"
      ]
    },
    {
      name: "SAGAR Initiative",
      description: "Security and Growth for All in the Region - India's vision for the Indian Ocean region focusing on maritime security and economic cooperation.",
      focus: "Maritime security, economic cooperation, sustainable development, disaster management",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
      achievements: [
        "Indian Ocean Rim Association leadership",
        "Maritime security cooperation",
        "Blue economy initiatives",
        "Disaster response coordination",
        "Fisheries and marine resources"
      ]
    }
  ];

  const currentDoctrine = doctrines[selectedDoctrine];

  return (
    <div className="doctrines-dreams">
      <div className="doctrines-header">
        <h1>📜 Doctrines & Dreams</h1>
        <p>India's Foreign Policy Evolution: From Non-Alignment to Global Leadership</p>
      </div>

             <div className="doctrines-tabs">
         <button 
           className={`tab ${activeTab === 'doctrines' ? 'active' : ''}`}
           onClick={() => setActiveTab('doctrines')}
         >
           Foreign Policy Doctrines
         </button>
         <button 
           className={`tab ${activeTab === 'initiatives' ? 'active' : ''}`}
           onClick={() => setActiveTab('initiatives')}
         >
           Strategic Initiatives
         </button>
         <button 
           className={`tab ${activeTab === 'timeline' ? 'active' : ''}`}
           onClick={() => setActiveTab('timeline')}
         >
           Historical Timeline
         </button>
       </div>

      {activeTab === 'doctrines' && (
        <div className="doctrines-content">
          <div className="doctrines-selector">
            {Object.entries(doctrines).map(([key, doctrine]) => (
              <div 
                key={key}
                className={`doctrine-card ${selectedDoctrine === key ? 'selected' : ''}`}
                onClick={() => handleLeaderClick(key)}
                style={{ borderColor: doctrine.color }}
              >
                <div className="doctrine-image">
                  <img src={doctrine.image} alt={doctrine.leader} />
                </div>
                <div className="doctrine-info">
                  <h3>{doctrine.name}</h3>
                  <p className="period">{doctrine.period}</p>
                  <p className="leader">{doctrine.leader}</p>
                </div>
              </div>
            ))}
          </div>

          {!isMobile && (
            <div className="doctrine-details">
              <div className="doctrine-header" style={{ backgroundColor: currentDoctrine.color }}>
                <h2>{currentDoctrine.name}</h2>
                <p className="period">{currentDoctrine.period} • {currentDoctrine.leader}</p>
              </div>
              
              <div className="doctrine-body">
                <p className="description">{currentDoctrine.description}</p>
                
                <div className="doctrine-sections">
                  <div className="section">
                    <h3>🎯 Core Principles</h3>
                    <ul>
                      {currentDoctrine.principles.map((principle, index) => (
                        <li key={index}>{principle}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="section">
                    <h3>🏆 Key Achievements</h3>
                    <ul>
                      {currentDoctrine.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'initiatives' && (
        <div className="initiatives-content">
          <div className="initiatives-grid">
            {initiatives.map((initiative, index) => (
              <div key={index} className="initiative-card">
                <div className="initiative-header">
                  <img src={initiative.logo} alt={initiative.name} onError={(e) => {
                    e.target.src = "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg";
                  }} />
                  <h3>{initiative.name}</h3>
                </div>
                <p className="description">{initiative.description}</p>
                {initiative.members && (
                  <div className="members">
                    <h4>Members:</h4>
                    <div className="member-tags">
                      {initiative.members.map((member, idx) => (
                        <span key={idx} className="member-tag">{member}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="focus">
                  <h4>Focus Areas:</h4>
                  <p>{initiative.focus}</p>
                </div>
                {initiative.achievements && (
                  <div className="achievements">
                    <h4>Key Achievements:</h4>
                    <ul>
                      {initiative.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="timeline-content">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">1947</div>
              <div className="timeline-content">
                <h3>Independence & Non-Alignment</h3>
                <p>India gains independence and adopts Nehruvian foreign policy</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">1954</div>
              <div className="timeline-content">
                <h3>Panchsheel Agreement</h3>
                <p>Five Principles of Peaceful Coexistence with China</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">1961</div>
              <div className="timeline-content">
                <h3>Non-Aligned Movement</h3>
                <p>India co-founds the Non-Aligned Movement</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">1971</div>
              <div className="timeline-content">
                <h3>Indira Doctrine</h3>
                <p>Bangladesh Liberation War and Soviet Treaty</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">1974</div>
              <div className="timeline-content">
                <h3>Nuclear Test</h3>
                <p>Peaceful Nuclear Explosion demonstrates capability</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">1996</div>
              <div className="timeline-content">
                <h3>Gujral Doctrine</h3>
                <p>Neighborhood-first policy with unilateral concessions</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2014</div>
              <div className="timeline-content">
                <h3>Modi Doctrine</h3>
                <p>Multi-aligned foreign policy and global leadership</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2023</div>
              <div className="timeline-content">
                <h3>G20 Presidency</h3>
                <p>India leads G20 with 'Vasudhaiva Kutumbakam' theme</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && selectedLeader && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{selectedLeader.name}</h2>
            <p className="period">{selectedLeader.period}</p>
            <div className="modal-image">
              <img src={selectedLeader.image} alt={selectedLeader.name} />
            </div>
            <p className="description">{selectedLeader.description}</p>
            <div className="doctrine-sections">
              <div className="section">
                <h3>🎯 Core Principles</h3>
                <ul>
                  {selectedLeader.principles.map((principle, index) => (
                    <li key={index}>{principle}</li>
                  ))}
                </ul>
              </div>
              <div className="section">
                <h3>🏆 Key Achievements</h3>
                <ul>
                  {selectedLeader.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button onClick={closeModal} className="close-button">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctrinesDreams;
