import Input from "./Input";

const Post = () => {
  return (
    <div className="bg-4 p-5 rounded-lg w-1/2 mx-auto">
      <div className="text-xl font-bold">Post</div>
      <div className="flex flex-col space-y-4 mt-4">
        <Input title="Nama" type="text" placeholder="Enter your label" />
        <Input title="Gunung" type="text" placeholder="Enter your label" />
        <Input title="Tanggal" type="date" placeholder="Enter your label" />
      </div>
    </div>
  );
};

export default Post;
