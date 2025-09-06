import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartaParaMiAmor() {
  const [abierto, setAbierto] = useState(false);

  const toggleCarta = () => setAbierto(!abierto);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Corazones flotando */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400"
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.5 }}
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${(i * 7) % 100}%`,
            fontSize: `${12 + (i % 8)}px`,
          }}
        >
          ❤
        </motion.div>
      ))}

      <div className="flex flex-col items-center text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-pink-700 mb-6 drop-shadow">
          Un mensaje de perdón de mi parte, amor
        </h1>

        <div onClick={toggleCarta} className="relative w-64 h-48 cursor-pointer">
          {/* Sobre */}
          <div className="relative w-full h-full">
            {/* Cuerpo */}
            <div className="absolute inset-0 bg-pink-200 rounded-md shadow-lg" />

            {/* Solapa invertida arriba */}
            <div className="absolute top-0 left-0 right-0 mx-auto w-0 h-0 border-l-[128px] border-r-[128px] border-t-[96px] border-l-transparent border-r-transparent border-t-pink-300 origin-top" />

            {/* Corazón */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-4xl text-red-600"
              >
                ❤️
              </motion.div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {abierto && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: -40, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="mt-6 backdrop-blur-md bg-white/90 border border-pink-200 rounded-2xl shadow-2xl p-6 sm:p-10 max-w-2xl mx-4 text-center"
            >
              <header className="mb-6 sm:mb-8">
                <p className="uppercase tracking-widest text-pink-500 text-xs">Con amor y sinceridad</p>
                <h2 className="text-2xl sm:text-3xl font-semibold mt-1 text-pink-700">Mi amor</h2>
              </header>

              <article className="prose prose-pink max-w-none text-pink-800 text-left">
                <p>
                  Hoy necesito abrir mi corazón y escribirte con total sinceridad. Sé que te hice daño y no hay excusa para lo que pasó. Fui imprudente, desconsiderado y egoísta. Mis palabras estuvieron fuera de lugar, y entiendo perfectamente tu enojo y el dolor que sentiste al leerlas. Quiero pedirte perdón con toda el alma.
                </p>
                <p>
                  Lo que más me duele es que, con una simple tontería, logré hacerte sentir mal, cuando lo único que quiero en esta vida es hacerte feliz y cuidarte. No pensé en ti ni en lo que significas para mí, y eso fue un error enorme del que me arrepiento profundamente. Tú eres lo más valioso que tengo, la persona que amo con todo lo que soy, y jamás debí poner en duda eso con un comentario tan tonto.
                </p>
                <p>
                  Quiero que sepas algo que nunca le he dicho a nadie: <strong>tú eres la única persona para la que me nace escribir una carta como esta</strong>. Nunca lo he hecho por nadie más, porque nunca nadie me había importado tanto ni había sido tan especial en mi vida. Esta carta es solo para ti, porque eres única, porque eres la razón por la que quiero esforzarme y mejorar cada día.
                </p>
                <p>
                  No quiero que pienses que no eres suficiente; al contrario, eres mucho más de lo que alguna vez soñé tener. Y sé que con lo que pasó dañé tu confianza, pero también sé que estoy dispuesto a luchar por recuperarla, con hechos y con amor, no solo con palabras.
                </p>
                <p>
                  Te pido perdón por no haberte cuidado como mereces, por no haber pensado antes de actuar y por haberte hecho sentir miserable. Prometo que aprenderé de esto, que seré mejor, y que jamás volveré a fallarte de esta forma.
                </p>
                <p>
                  Te amo con todo mi corazón, y quiero que tengas la certeza de que eres y siempre serás la persona más importante en mi vida. Gracias por ser mi amor, por ser especial, y por enseñarme lo que significa realmente querer a alguien.
                </p>
              </article>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                <span className="text-sm text-pink-600">Con todo mi amor, <span className="font-semibold">Fernando que se arrepiente de todo y quiere tu perdón 💔</span></span>
              </div>

              <div className="text-center mt-6">
                <button
                  onClick={toggleCarta}
                  className="text-xs text-pink-500 underline hover:text-pink-700"
                >
                  Cerrar carta
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
