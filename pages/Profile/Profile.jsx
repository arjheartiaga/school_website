import React from "react";
import Buttom from "../Buttom/Buttom";
import "./Profile.css";

// IMAGES (same as your code)
import arnel from "../../utils/image/arnel.jpg";
import james from "../../utils/image/james.jpg";
import gemma from "../../utils/image/gemma.jpg";
import riyan from "../../utils/image/riyan.jpg";
import jamela from "../../utils/image/jamela.jpg";
import jose from "../../utils/image/jose.jpg";
import albert from "../../utils/image/albert.jpg";
import angelica from "../../utils/image/angelica.jpg";
import flores from "../../utils/image/flores.jpg";
import marry from "../../utils/image/marry.jpg";
import mia from "../../utils/image/mia.jpg";
// import ayieh from "../../utils/image/ayieh.jpg";
import marynol from "../../utils/image/marynol.jpg";
import ruel from "../../utils/image/ruel.jpg";
import thelma from "../../utils/image/thelma.jpg";
import june from "../../utils/image/june.jpg";
import none from "../../utils/image/none.jpg";

const Card = ({ img, name, role }) => (
  <div className="org-carder">
    <img src={img} alt={name} />
    <h3>{name}</h3>
    <span>{role}</span>
  </div>
);

const Profile = () => {
  return (
    <div className="admin-body">

      <h1 className="title">
        <span>PERSONAL DETAILS IN DTC ADMIN</span>
      </h1>

      {/* PRESIDENT */}
      <div className="level center">
        <Card
          img={arnel}
          name="Dr.Arnel Quiño"
          role="DTC President"
        />
        <Card
          img={none}
          name="Magencio D. Celis"
          role="College Dept. Head of Admin & Operation"
        />
      </div>

      {/* HEADS */}
      <div className="level row">
        <Card img={james} name="James Nicholas S. Besinga" role="HEAD BSIS DEPT" />
        <Card img={gemma} name="Gemma D. Pabatao" role="HEAD BSTM DEPT" />
        <Card img={riyan} name="Riyan V. Rico" role="HEAD BSCRIM DEPT" />
        <Card img={jamela} name="Jamela B. Cando" role="HEAD BTVTED DEPT" />
        <Card img={jose} name="Jose G. Cepedoza" role="MUNICIPAL MAYOR / BOT CHAIRMAN" />
        <Card img={albert} name="Albert B. Vitor" role="MUNICIPAL V MAYOR / BOT CHAIRMAN" />
      </div>

      {/* INSTRUCTORS */}
      <div className="brader">
        <Card img={marynol} name="Marynol Virgie P. Lofranco" role="REGISTRAR" />
        <Card img={angelica} name="Angelica V. Pacris" role="BSIS Instructor" />
        <Card img={flores} name="Florence S. Flores" role="P.E Instructor" />
        <Card img={marry} name="Mary Grace E. Vidad" role="BSCRIM Instructor" />
        <Card img={mia} name="Mia Rose E. Casusula" role="BTVTED Instructor" />
        {/* <Card img={ayieh} name="Virgilo P. Columnas" role="REGISTRAR" /> */}
        <Card img={albert} name="Vicente S. Dagangon" role="DIRECTOR ON RESEARCH & EXTENSION" />
        <Card img={ruel} name="Ruel S. Villamor" role="BSTM Instructor" />
        <Card img={thelma} name="Thelma G. Labisto" role="Instructor" />
        <Card img={none} name="Nicando Pagaran" role="Librarian" />
        <Card img={june} name="June Q. Ayento" role="NSTP Coordinator" />
        
      </div>

      <div className="py-1">
        <Buttom />
      </div>

    </div>
  );
};

export default Profile;
