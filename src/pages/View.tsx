import ProfileCard from "../components/TarjetaPerfil";

const View = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12">
      <h1 className="text-3xl font-black text-slate-800 mb-10">
        Sugerencias para ti
      </h1>
      {/* Contenedor flex para alinear las tarjetas */}
      <div className="flex flex-wrap justify-center gap-8">
        <ProfileCard
          profileName="Ana"
          profilePhoto="https://avatars.githubusercontent.com/u/246356259?v=4"
          profileProfession="Developer"
        />
        <ProfileCard
          profileName="Bouchra"
          profilePhoto="https://avatars.githubusercontent.com/u/258917412?v=4&size=64"
          profileProfession="Developer"
        />
        <ProfileCard
          profileName="Alberto"
          profilePhoto="https://avatars.githubusercontent.com/u/25334358?v=4&size=40"
          profileProfession="Developer"
        />
      </div>
    </div>
  );
};

export default View;