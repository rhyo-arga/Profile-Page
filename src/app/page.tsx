import Image from 'next/image';
import RefreshButton from './refreshButton'; 
interface User {
  name: {
    title: string;
    first: string;
    last: string;
  };
  picture: {
    large: string;
  };
  email: string;
  phone: string;
  location: {
    city: string;
    country: string;
  };
  dob: {
    age: number;
    date: string;
  };
}

async function fetchRandomUser(): Promise<User> {
  const response = await fetch('https://randomuser.me/api/', {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }

  const data = await response.json();
  return data.results[0];
}

const getRandomHexColor = () => {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  return `#${randomColor.padStart(6, '0')}`;
};

export default async function ProfilePage() {
  const user = await fetchRandomUser();
  const color1 = getRandomHexColor();
  const color2 = getRandomHexColor();
  const birthDate = new Date(user.dob.date).toLocaleDateString('US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

  return (
    <main className="flex items-center min-h-screen p-4 bg-slate-100">
      <div className="relative w-full shadow-lg rounded-2xl overflow-hidden">
        <div 
        className="h-64 rounded-t-2xl bg-gradient-to-r"
        style={{
              backgroundImage: `linear-gradient(to right, ${color1}, ${color2})`,
            }}></div>
        <div className="bg-white p-10 pt-0">
          <Image
            src={user.picture.large}
            alt={`Profile picture of ${user.name.first}`}
            width={150}
            height={150}
            className="rounded-full ring-4 ring-white shadow-md"
            priority
          />

          <div className="text-left mt-4">
            <h1 className="text-3xl font-bold text-slate-800">
              {user.name.title}. {user.name.first} {user.name.last}
            </h1>
            <p className="text-slate-500 font-medium mb-6">🌎{user.location.city}, {user.location.country}</p>

            <div className="space-y-4 text-slate-700 text-left">
              <p className="flex items-center">
                <span className="w-6 mr-3 text-xl">📧</span>
                <span className="font-light truncate">{user.email}</span>
              </p>
              <p className="flex items-center">
                <span className="w-6 mr-3 text-xl">📞</span>
                <span className="font-light">{user.phone}</span>
              </p>
              <p className="flex items-center">
                <span className="w-6 mr-3 text-xl">🎂</span>
                <span className="font-light">{birthDate}, {user.dob.age} Years Old</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-8 left-350 z-10">
          <RefreshButton />
      </div>
    </main>
  );
}