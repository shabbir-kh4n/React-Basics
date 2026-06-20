import ProfileCard from './ProfileCard';
import './App.css';

function App() {
  return (
    <div className="App">
      <ProfileCard
      name= "Shabbir"
      bio= "King of Khan"
      profilePicture='https://imgs.search.brave.com/lfdriX010gPwRaORgqNXgcPxoVCcMl9e6hIOwyMTj2M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/aWNvbnM4LmNvbS9l/eHRlcm5hbC1mbGF0/LWNpcmNsZS1kZXNp/Z24tY2lyY2xlLzEy/MDAvZXh0ZXJuYWwt/UHJvZmlsZS1BdmF0/YXItd2ViLWFuZC1u/ZXR3b3JraW5nLWZs/YXQtY2lyY2xlLWRl/c2lnbi1jaXJjbGUu/anBn'
      />
    </div>
  );
}

export default App;
