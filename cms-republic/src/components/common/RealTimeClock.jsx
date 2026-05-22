import { useEffect, useState } from 'react';

const RealTimeClock = () => {
    const [time, setTime] = useState(null);

    useEffect(() => {
        const updateTime = () => setTime(new Date());
        updateTime();
        const timerId = setInterval(updateTime, 1000);

        return () => clearInterval(timerId);
    }, []);

    if (!time) {
        return null;
    }

    const pad = (num) => String(num).padStart(2, '0');

    const formattedDate = `${time.getDate()}${['th', 'st', 'nd', 'rd'][((time.getDate() % 100) - 20) % 10] || 'th'} ${time.toLocaleString('default', { month: 'long' })} ${time.getFullYear()}`;
    const formattedTime = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;

    return (
        <div>
            🕑 {formattedDate} - {formattedTime}
        </div>
    );
};

export default RealTimeClock;
