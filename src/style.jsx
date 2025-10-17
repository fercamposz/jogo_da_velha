import styled from "styled-components";
import hash from "./assets/hash.svg";

export const Container = styled.div`
  width: 100vw;
  min-height: 100vh;
  position: relative;
  overflow: hidden;

  * {
    font-family: "Kantumruy Pro", sans-serif;
    list-style: none;
    transition: 0.3s ease;
  }

  /* ---------- SWITCH ---------- */
  #check {
    display: none;
  }

  .switch {
    position: absolute;
    background: linear-gradient(135deg, #c77dff, #4d1779ff);
    width: 70px;
    height: 32px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    padding: 2px;
    cursor: pointer;
    box-shadow: 0 0 10px rgba(173, 91, 255, 0.5);
    margin: 12px 0 0 12px;
    z-index: 10;
  }

  .slider {
    position: absolute;
    background-color: white;
    border-radius: 50%;
    height: 30px;
    width: 30px;
    transition: all 0.3s ease;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
  }

  #check:checked ~ .switch {
    background: linear-gradient(135deg, #6c63ff, #00d4ff);
    box-shadow: 0 0 15px rgba(0, 212, 255, 0.5);
  }

  #check:checked ~ .switch .slider {
    transform: translateX(38px);
  }

  .logo-night,
  .btn-night {
    filter: hue-rotate(260deg);
  }

  /* ---------- CONTEÚDO ---------- */
  .patt {
    width: inherit;
    min-height: inherit;
    display: grid;
    place-items: center;
    position: relative;
    z-index: 2;

    h1 {
      font-weight: 400;
      display: flex;
      align-items: center;
      font-size: 2rem;
      background: linear-gradient(45deg, #ffffffff, #d7bfffff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    main {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 90vw;

      ul {
        width: 200px;

        li {
          font-size: 100px;
          text-align: center;
        }
      }

      tbody {
        position: relative;
        background: url(${hash});
        background-size: 95%;
        background-repeat: no-repeat;
        background-position: center;
        width: 450px;
        height: 450px;
        border-radius: 25px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        padding: 10px;
        box-shadow: 0 0 25px rgba(162, 91, 255, 0.25);

        tr {
          height: 150px;
          width: 450px;
          display: flex;
          position: relative;

          td {
            height: inherit;
            width: 150px;
            cursor: pointer;
            border-radius: 15px;
            font-size: 125px;
            text-align: center;
            transition: 0.3s ease;

            :hover {
              background: rgba(189, 152, 250, 0.12);
              box-shadow: 0 0 12px rgba(162, 91, 255, 0.3);
              transform: scale(1.05);
            }
          }
        }
      }
    }

    button {
      width: 180px;
      height: 55px;
      border-radius: 100px;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      font-size: 21px;
      cursor: pointer;
      transition: 0.2s;
      color: #fff;
      font-weight: 500;
      letter-spacing: 0.5px;
      background: linear-gradient(45deg, #fafafaff, #4e058aff);
      box-shadow: 0 0 15px rgba(157, 78, 221, 0.5);

      img {
        object-fit: cover;
        height: 60%;
      }

      :hover {
        transform: translateY(-2px);
        box-shadow: 0 0 20px rgba(255, 255, 255, 1);
      }

      :active {
        transform: scale(0.96);
        box-shadow: 0 0 10px rgba(162, 91, 255, 0.5);
      }
    }
  }

  /* ---------- LIGHT MODE ---------- */
  .light {
    background: linear-gradient(180deg, #9364c5ff, #451c81ff);
    * {
      color: #2a2a2a;
    }

    tbody {
      border: 1px solid #e0d1ff;
      box-shadow: inset -5px -5px 4px #ffffff,
        inset 5px 5px 4px rgba(162, 91, 255, 0.15);
    }

    .active {
      font-size: 140px;
      background: linear-gradient(45deg, #ffffffff, #ddb8fcff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  /* ---------- NIGHT MODE ---------- */
  .night {
    background: radial-gradient(circle at top, #2a145a, #1a0b2e);
    position: relative;
    overflow: hidden;

    /* ---------- ESTRELAS ---------- */
    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 200%;
      height: 200%;
      background-image: radial-gradient(
          2px 2px at 20% 20%,
          rgba(255, 255, 255, 0.8),
          transparent
        ),
        radial-gradient(
          1.5px 1.5px at 70% 40%,
          rgba(255, 255, 255, 0.8),
          transparent
        ),
        radial-gradient(
          2px 2px at 50% 80%,
          rgba(255, 200, 255, 0.8),
          transparent
        ),
        radial-gradient(
          1px 1px at 90% 10%,
          rgba(180, 160, 255, 0.8),
          transparent
        ),
        radial-gradient(
          2px 2px at 10% 90%,
          rgba(200, 150, 255, 0.9),
          transparent
        );
      background-size: 400px 400px;
      animation: starsMove 20s linear infinite;
      z-index: 0;
      opacity: 0.7;
    }

    &::after {
      animation-delay: 10s;
      opacity: 0.4;
    }

    @keyframes starsMove {
      0% {
        transform: translateY(0);
      }
      100% {
        transform: translateY(-400px);
      }
    }

    * {
      color: #e0d4ff;
      position: relative;
      z-index: 2;
    }

    tbody {
      border: 1px solid #3d2b5b;
      box-shadow: inset -4px -4px 6px rgba(255, 255, 255, 0.08),
        inset 5px 5px 6px rgba(0, 0, 0, 0.4);
    }

    button {
      background: linear-gradient(45deg, #b9beffff, #4308b9ff);
      box-shadow: 0 0 20px rgba(142, 45, 226, 0.4);

      :hover {
        transform: translateY(-2px);
        box-shadow: 0 0 20px rgba(255, 255, 255, 1);
      }
    }

    .active {
      font-size: 140px;
      background: linear-gradient(45deg, #9d4edd, #00d4ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
`;
