import { useEffect, useState } from 'react'

const Azkar = () => {
    const [dhikr, setDhikr] = useState('');
    
        useEffect(() => {
            // Function to fetch dhikr from the backend
            const fetchDhikr = async () => {
                try {
                    const response = await fetch('http://localhost:5000/azkar');
                    const data = await response.json();
                    setDhikr(data.dhikr);
    
                    // Display notification
                    if (Notification.permission === 'granted') {
                        new Notification(data.dhikr);
                    }
                } catch (error) {
                    console.error('Error fetching dhikr:', error);
                }
            };
    
            // Request notification permission
            if (Notification.permission !== 'granted') {
                Notification.requestPermission();
            }
    
            // Fetch dhikr every 5 minutes (300000 ms)
            fetchDhikr();
            const interval = setInterval(fetchDhikr, 1000);
    
            // Cleanup interval on component unmount
            return () => clearInterval(interval);
        }, []);
  return (
    <div>
    <h1>ذكر اليوم</h1>
    <p>{dhikr}</p>
</div>
  )
}

export default Azkar
