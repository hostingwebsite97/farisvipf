const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

const oldStateBlock = `  const [tripType, setTripType] = useState<'One Way' | 'Round Trip' | 'Full Day'>(() => {
    return (localStorage.getItem('faris_booking_tripType') as any) || 'One Way';
  });
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [showPickupDropdown, setShowPickupDropdown] = useState(false);
  const [pickup, setPickup] = useState(() => localStorage.getItem('faris_booking_pickup') || '');
  const [destination, setDestination] = useState(() => localStorage.getItem('faris_booking_destination') || '');
  const [date, setDate] = useState(() => localStorage.getItem('faris_booking_date') || new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(() => localStorage.getItem('faris_booking_time') || '');
  const [passengers, setPassengers] = useState<number | ''>(() => {
    const saved = localStorage.getItem('faris_booking_passengers');
    return saved !== null ? Number(saved) : 2;
  });
  const [luggage, setLuggage] = useState<number | ''>(() => {
    const saved = localStorage.getItem('faris_booking_luggage');
    return saved !== null ? Number(saved) : 2;
  });
  const [vehicleId, setVehicleId] = useState(() => localStorage.getItem('faris_booking_vehicleId') || '');
    // Step Management
  const [step, setStep] = useState<number>(() => {
    const saved = localStorage.getItem('faris_booking_step');
    return saved !== null ? Number(saved) : 1;
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
    // Contact Details
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('faris_booking_name') || '');
  const [phone, setPhone] = useState(() => localStorage.getItem('faris_booking_phone') || '');
  const [email, setEmail] = useState(() => localStorage.getItem('faris_booking_email') || '');
  const [specialRequest, setSpecialRequest] = useState(() => localStorage.getItem('faris_booking_special') || '');
  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('faris_booking_tripType', tripType);
    localStorage.setItem('faris_booking_pickup', pickup);
    localStorage.setItem('faris_booking_destination', destination);
    localStorage.setItem('faris_booking_date', date);
    localStorage.setItem('faris_booking_time', time);
    localStorage.setItem('faris_booking_passengers', String(passengers));
    localStorage.setItem('faris_booking_luggage', String(luggage));
    localStorage.setItem('faris_booking_vehicleId', vehicleId);
    localStorage.setItem('faris_booking_step', String(step));
    localStorage.setItem('faris_booking_name', customerName);
    localStorage.setItem('faris_booking_phone', phone);
    localStorage.setItem('faris_booking_email', email);
    localStorage.setItem('faris_booking_special', specialRequest);
  }, [tripType, pickup, destination, date, time, passengers, luggage, vehicleId, step, customerName, phone, email, specialRequest]);`;

const newStateBlock = `  const [tripType, setTripType] = useState<'One Way' | 'Round Trip' | 'Full Day'>('One Way');
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [showPickupDropdown, setShowPickupDropdown] = useState(false);
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState<number | ''>(2);
  const [luggage, setLuggage] = useState<number | ''>(2);
  const [vehicleId, setVehicleId] = useState('');
  // Step Management
  const [step, setStep] = useState<number>(1);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  // Contact Details (Pre-fill from logged in user if available)
  const [customerName, setCustomerName] = useState(() => user?.name || '');
  const [phone, setPhone] = useState(() => user?.phone || '');
  const [email, setEmail] = useState(() => user?.email || '');
  const [specialRequest, setSpecialRequest] = useState('');`;

if (content.includes('faris_booking_tripType')) {
  content = content.replace(oldStateBlock, newStateBlock);
  fs.writeFileSync('src/components/BookingWidget.tsx', content);
  console.log("Successfully removed localStorage caching for booking form draft, keeping auth intact!");
} else {
  console.log("Could not find exact oldStateBlock");
}
