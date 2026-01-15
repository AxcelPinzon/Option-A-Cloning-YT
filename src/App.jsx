import Header from "./components/Header";
import Video from "./components/Video";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <>
      <Header />
      <div className="flex px-6 pt-4 gap-6">
        <Video />
        <Sidebar />
      </div>
    </>
  );
}

export default App;
