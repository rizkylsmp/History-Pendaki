import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col  gap-5 py-10 px-20">
      <div className="text-xl font-bold">Activity</div>
      <div className="bg-2 p-5 rounded-lg">
        <Link to="/post" className="bg-3 rounded-lg p-2 text-center text-lg">
          + Tambah History
        </Link>
      </div>
    </div>
  );
};

export default Home;
