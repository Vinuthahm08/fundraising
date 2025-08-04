import React, { useState, useEffect } from 'react';
import sampleImg from '../assets/dogs.jpg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import gallery1 from '../assets/gallery1.jpg';
import gallery2 from '../assets/gallery2.jpg';
import gallery3 from '../assets/gallery3.jpg';
import gallery4 from '../assets/gallery4.jpg';
import gallery5 from '../assets/gallery5.jpg';
import gallery6 from '../assets/gallery6.jpg';
import gallery7 from '../assets/gallery7.jpg';
import gallery8 from '../assets/gallery8.jpg';
import gallery9 from '../assets/gallery9.jpg';

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('once');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [totalAmount, setTotalAmount] = useState(1500);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/user')
      .then(res => setUserData(res.data))
      .catch(err => console.error("Error fetching user data:", err));
  }, []);

  const leaderboardData = [
    { rank: 1, name: 'Rahul Sharma', amount: 5000, location: 'Lucknow' },
    { rank: 2, name: 'Priya Patel', amount: 4500, location: 'Varanasi' },
    { rank: 3, name: 'Amit Singh', amount: 4000, location: 'Agra' },
    { rank: 4, name: 'Neha Gupta', amount: 3800, location: 'Kanpur' },
    { rank: 5, name: 'Prakruthi S', amount: 2700, location: 'Bengaluru' },
    { rank: 6, name: 'Pallvi P', amount: 2200, location: 'Bengaluru' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  const handleDonate = () => {
    if (selectedAmount) {
      alert(`
        Thank you for your donation!
        Donor: ${userData?.name || 'Vinutha HM'}
        Amount: ₹${selectedAmount}
        Payment Type: ${activeTab}
      `);
      setTotalAmount(prev => prev + selectedAmount);
      setSelectedAmount(null);
      const amountInput = document.querySelector('input[type="number"]');
      if (amountInput) amountInput.value = '';
    }
  };

  const amounts = [100, 500, 1000, 1500, 2000, 2500, 3000, 3500];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <nav className="fixed top-0 left-0 w-40 h-screen bg-black text-white flex flex-col items-center pt-10 z-50">
        <a href="#section1" className="mb-4 text-lg hover:text-orange-400">Dashboard</a>
        <a href="#donate" className="mb-4 text-lg hover:text-orange-400">Donate</a>
        <a href="#why-us" className="mb-4 text-lg hover:text-orange-400">Why Us?</a>
        <a href="#gallery" className="mb-4 text-lg hover:text-orange-400">Gallery</a>
        <button onClick={handleLogout} className="mt-auto mb-6 text-lg hover:text-orange-400">Logout</button>
      </nav>

      {/* Scrollable Main Area */}
      <div className="ml-40 w-full h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        {/* Section 1 */}
        <section id="section1" className="snap-start h-screen">
          <img src={sampleImg} alt="Intro" className="w-full h-4/6 object-cover" />
        </section>

        {/* Section 2 */}
        <section id="section2" className="snap-start h-screen overflow-hidden">
          <div className="h-full flex flex-col">
            <div className="h-full overflow-y-scroll">
              <div className="flex flex-col md:flex-row h-screen">
                {/* Donation Panel */}
                <div className="w-full md:w-1/2 p-6 overflow-y-auto">
                  <h1 className="text-3xl font-bold mb-4" id='donate'>Support Our Cause</h1>

                  <div className="mb-4 bg-gray-100 p-4 rounded">
                    <p><strong>Donor:</strong> {userData?.name || 'Vinutha HM'}</p>
                    <p><strong>Amount:</strong> ₹{totalAmount}</p>
                    <p><strong>Referral Code:</strong> {userData?.referralCode || 'AB49nfh92794'}</p>
                  </div>

                  <div className="flex mb-4 border-b">
                    <button className={`py-2 px-4 font-semibold ${activeTab === 'once' ? 'border-b-2 border-black' : 'text-gray-500'}`} onClick={() => setActiveTab('once')}>Pay Once</button>
                    <button className={`py-2 px-4 font-semibold ${activeTab === 'monthly' ? 'border-b-2 border-black' : 'text-gray-500'}`} onClick={() => setActiveTab('monthly')}>Monthly</button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {amounts.map((amt) => (
                      <button key={amt} onClick={() => setSelectedAmount(amt)} className={`border p-3 rounded ${selectedAmount === amt ? 'bg-black text-white' : 'hover:border-black'}`}>₹{amt}</button>
                    ))}
                  </div>

                  <button onClick={handleDonate} disabled={!selectedAmount} className={`w-full py-3 text-white font-bold rounded ${selectedAmount ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'}`}>DONATE NOW</button>

                  {/* Rewards */}
                  <div className="bg-yellow-50 rounded-lg mt-8 shadow-md p-4">
                    <h3 className="text-xl font-semibold text-black mb-4">Rewards for Donors</h3>
                    <ul className="list-none p-0">
                      <li className="py-2 text-lg border-b border-yellow-300">₹500+ — Your Name on Our Website</li>
                      <li className="py-2 text-lg border-b border-yellow-300">₹1000+ — Certificate of Appreciation</li>
                      <li className="py-2 text-lg border-b border-yellow-300">₹3000+ — Free Entry to Event</li>
                      <li className="py-2 text-lg">₹5000+ — Branded Merchandise</li>
                    </ul>
                  </div>
                </div>

                {/* Leaderboard */}
                <div className="w-full md:w-1/2 p-6 overflow-y-auto">
                  <h1 className="text-3xl font-bold mb-4">Top Donors</h1>
                  <div className="animate-bounce text-5xl mb-4">🏆</div>
                  <p className="text-gray-600 mb-6">Top donors will receive special rewards</p>
                  <div className="space-y-4">
                    {leaderboardData.map((person) => (
                      <div key={person.rank} className={`p-4 rounded shadow-md flex justify-between items-center ${
                        person.rank === 1 ? 'bg-yellow-100 border-l-4 border-yellow-400' :
                        person.rank === 2 ? 'bg-gray-100 border-l-4 border-gray-300' :
                        person.rank === 3 ? 'bg-orange-100 border-l-4 border-orange-400' :
                        'bg-green-100 border-l-4 border-green-400'
                      }`}>
                        <div>
                          <h3 className="font-bold">{person.name}</h3>
                          <p className="text-sm text-gray-600">{person.location}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-700 font-bold">₹{person.amount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">
                            {person.rank === 1 ? 'Top Donor' : person.rank === 2 ? 'Silver' : person.rank === 3 ? 'Bronze' : 'Supporter'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Why Us Section */}
              <section id="why-us" className="h-4/6 w-full bg-blue-50 p-10 flex items-center justify-center">
                <div className="max-w-4xl text-center">
                  <h1 className="text-4xl font-bold mb-6">Why Choose Us?</h1>
                  <p className="mb-4 text-gray-700 text-xl">
                    We are a trusted non-profit committed to preserving the cultural heritage of Uttar Pradesh.
                  </p>
                  <ul className="list-disc text-left ml-8 text-gray-700 space-y-2 text-xl">
                    <li>Preservation of traditional art forms</li>
                    <li>Training programs for young artisans</li>
                    <li>Free cultural events for underprivileged communities</li>
                    <li>Infrastructure development for rural artists</li>
                    <li>Documentation of endangered practices</li>
                  </ul>
                  <p className="mt-6 text-gray-700 text-xl">
                    92% of your donations go directly into our programs.
                  </p>
                </div>
              </section>

              {/* Gallery Section */}
              <div className="bg-white mt-10 p-6 rounded-lg shadow-md" id="gallery">
                <h2 className="text-2xl font-bold text-black mb-6">Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8, gallery9].map((img, i) => (
                    <img key={i} src={img} alt={`Gallery ${i + 1}`} className="w-full h-48 object-cover rounded-lg shadow-sm" />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
