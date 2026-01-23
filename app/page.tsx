'use client'

import React, { useState } from 'react';
import Image from "next/image";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="text-xl font-bold text-orange-500">
                HeatingSystems
              </a>
            </div>

            <div className="hidden md:block">
              <div className="flex space-x-8">
                <a href="/" className="hover:text-orange-500 transition-colors">Strona główna</a>
                <a href="/about" className="hover:text-orange-500 transition-colors">O firmie</a>
                <a href="/services" className="hover:text-orange-500 transition-colors">Oferta</a>
                <a href="/projects" className="hover:text-orange-500 transition-colors">Realizacje</a>
                <a href="/contact" className="hover:text-orange-500 transition-colors">Kontakt</a>
              </div>
            </div>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
            <div className="md:hidden bg-slate-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="/" className="block px-3 py-2 hover:bg-slate-700 rounded">Strona główna</a>
                <a href="/about" className="block px-3 py-2 hover:bg-slate-700 rounded">O firmie</a>
                <a href="/services" className="block px-3 py-2 hover:bg-slate-700 rounded">Oferta</a>
                <a href="/projects" className="block px-3 py-2 hover:bg-slate-700 rounded">Realizacje</a>
                <a href="/contact" className="block px-3 py-2 hover:bg-slate-700 rounded">Kontakt</a>
              </div>
            </div>
        )}
      </nav>
  );
};

const Footer = () => {
  return (
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-orange-500 mb-4">HeatingSystems</h3>
              <p className="text-gray-400">
                Profesjonalne systemy grzewcze dla Twojego domu i firmy
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontakt</h4>
              <p className="text-gray-400">Email: kontakt@heatingsystems.pl</p>
              <p className="text-gray-400">Tel: +48 123 456 789</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Godziny pracy</h4>
              <p className="text-gray-400">Pn-Pt: 8:00 - 18:00</p>
              <p className="text-gray-400">Sob: 9:00 - 14:00</p>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 HeatingSystems. Wszelkie prawa zastrzeżone.</p>
          </div>
        </div>
      </footer>
  );
};

const HomePage = () => {
  return (
      <>
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              HeatingSystems Company
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Nowoczesne systemy grzewcze i chłodnicze dla Twojego komfortu.
              Ponad 15 lat doświadczenia w branży.
            </p>
            <a
                href="/contact"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Skontaktuj się z nami
            </a>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
              Nasze usługi
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Instalacje CO</h3>
                <p className="text-gray-600">
                  Projektowanie i montaż kompletnych systemów centralnego ogrzewania dostosowanych do Twoich potrzeb.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Klimatyzacja</h3>
                <p className="text-gray-600">
                  Montaż i serwis systemów klimatyzacji dla domów jednorodzinnych i budynków komercyjnych.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Serwis i konserwacja</h3>
                <p className="text-gray-600">
                  Regularne przeglądy i naprawy systemów grzewczych oraz klimatyzacyjnych.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Pompy ciepła</h3>
                <p className="text-gray-600">
                  Ekologiczne rozwiązania grzewcze wykorzystujące odnawialne źródła energii.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Ogrzewanie podłogowe</h3>
                <p className="text-gray-600">
                  Komfortowe i ekonomiczne systemy ogrzewania podłogowego dla każdego wnętrza.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Audyty energetyczne</h3>
                <p className="text-gray-600">
                  Profesjonalna analiza efektywności energetycznej Twojego domu lub firmy.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
              Dlaczego my?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">15+</div>
                <p className="text-gray-600">Lat doświadczenia</p>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
                <p className="text-gray-600">Zrealizowanych projektów</p>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">100%</div>
                <p className="text-gray-600">Zadowolonych klientów</p>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">24/7</div>
                <p className="text-gray-600">Wsparcie techniczne</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-orange-500 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Gotowy na współpracę?
            </h2>
            <p className="text-xl mb-8">
              Skontaktuj się z nami już dziś i otrzymaj bezpłatną wycenę dla swojego projektu
            </p>
            <a
                href="/contact"
                className="inline-block bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Wyślij zapytanie
            </a>
          </div>
        </section>
      </>
  );
};

const AboutPage = () => {
  return (
      <div className="bg-white">
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">O firmie</h1>
            <p className="text-xl text-gray-300">Poznaj naszą historię i wartości</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Nasza historia</h2>
            <p className="text-lg text-gray-700 mb-4">
              HeatingSystems Company została założona w 2009 roku przez zespół doświadczonych inżynierów z pasją do nowoczesnych rozwiązań grzewczych. Od samego początku naszą misją było dostarczanie najwyższej jakości systemów grzewczych i klimatyzacyjnych, które łączą efektywność energetyczną z komfortem użytkowania.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Przez lata rozwijaliśmy nasze umiejętności i poszerzaliśmy ofertę, aby sprostać rosnącym wymaganiom rynku. Dzisiaj jesteśmy jednym z wiodących dostawców kompleksowych rozwiązań grzewczych w regionie, obsługując zarówno klientów indywidualnych, jak i duże przedsiębiorstwa.
            </p>
            <p className="text-lg text-gray-700">
              Nasz zespół składa się z wykwalifikowanych specjalistów, którzy regularnie uczestniczą w szkoleniach i certyfikacjach, aby być na bieżąco z najnowszymi technologiami i normami branżowymi.
            </p>
          </div>
        </section>

        <section className="py-16 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-slate-900">Nasze wartości</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">Jakość</h3>
                  <p className="text-gray-700">
                    Wykorzystujemy tylko sprawdzone komponenty od renomowanych producentów i stosujemy najwyższe standardy wykonawstwa.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">Terminowość</h3>
                  <p className="text-gray-700">
                    Szanujemy czas naszych klientów i zawsze dotrzymujemy ustalonych terminów realizacji projektów.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">Profesjonalizm</h3>
                  <p className="text-gray-700">
                    Nasz zespół to wykwalifikowani specjaliści z wieloletnim doświadczeniem i nieustannie podnoszący swoje kwalifikacje.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">Ekologia</h3>
                  <p className="text-gray-700">
                    Promujemy rozwiązania energooszczędne i przyjazne dla środowiska, pomagając zmniejszać ślad węglowy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Certyfikaty i uprawnienia</h2>
            <p className="text-lg text-gray-700 mb-4">
              Nasza firma posiada wszystkie niezbędne certyfikaty i uprawnienia do wykonywania instalacji grzewczych i klimatyzacyjnych. Jesteśmy autoryzowanym partnerem wiodących producentów systemów grzewczych, co pozwala nam oferować najlepsze rozwiązania i gwarancje producenta.
            </p>
            <p className="text-lg text-gray-700">
              Regularnie uczestniczymy w szkoleniach technicznych i branżowych konferencjach, aby być na bieżąco z najnowszymi trendami i technologiami w branży HVAC.
            </p>
          </div>
        </section>
      </div>
  );
};

const ServicesPage = () => {
  return (
      <div className="bg-white">
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Nasza oferta</h1>
            <p className="text-xl text-gray-300">Kompleksowe rozwiązania grzewcze i klimatyzacyjne</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Instalacje centralnego ogrzewania</h2>
                  <p className="text-gray-700 mb-4">
                    Projektujemy i montujemy kompletne systemy centralnego ogrzewania dostosowane do indywidualnych potrzeb. Oferujemy rozwiązania oparte na różnych źródłach ciepła: kotły gazowe, olejowe, na paliwa stałe oraz pompy ciepła.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Projektowanie instalacji CO</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Montaż kotłowni i systemów grzewczych</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Modernizacja istniejących instalacji</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Dobór optymalnych rozwiązań</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center">
                  <svg className="w-32 h-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center order-2 md:order-1">
                  <svg className="w-32 h-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Systemy klimatyzacji</h2>
                  <p className="text-gray-700 mb-4">
                    Montaż i serwis klimatyzacji dla domów, mieszkań, biur i obiektów komercyjnych. Oferujemy systemy split, multi-split oraz centrale klimatyzacyjne dostosowane do wielkości pomieszczeń.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Klimatyzacja domowa i biurowa</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Systemy multisplit</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Klimatyzacja przemysłowa</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Serwis i konserwacja urządzeń</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Pompy ciepła</h2>
                  <p className="text-gray-700 mb-4">
                    Ekologiczne rozwiązania grzewcze wykorzystujące energię odnawialną. Montujemy pompy ciepła powietrze-woda, gruntowe oraz wodne, które pozwalają znacząco obniżyć koszty ogrzewania.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Pompy powietrze-woda</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Pompy gruntowe</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Pompy wodne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Instalacje hybrydowe</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center">
                  <svg className="w-32 h-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center order-2 md:order-1">
                  <svg className="w-32 h-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                  </svg>
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Ogrzewanie podłogowe</h2>
                  <p className="text-gray-700 mb-4">
                    Komfortowe i ekonomiczne rozwiązanie dla każdego domu. Montujemy systemy ogrzewania podłogowego wodne i elektryczne, idealne dla nowych budynków i remontów.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Systemy wodne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Systemy elektryczne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Projektowanie rozmieszczenia rur</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Integracja z systemem CO</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Serwis i konserwacja</h2>
                  <p className="text-gray-700 mb-4">
                    Regularne przeglądy i naprawy systemów grzewczych oraz klimatyzacyjnych. Oferujemy umowy serwisowe zapewniające bezawaryjną pracę Twoich instalacji.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Przeglądy okresowe</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Naprawy i usuwanie usterek</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Czyszczenie i konserwacja</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>Pogotowie 24/7</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center">
                  <svg className="w-32 h-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-orange-500 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">Potrzebujesz wyceny?</h2>
            <p className="text-lg mb-8">
              Skontaktuj się z nami, a nasi specjaliści przygotują dla Ciebie bezpłatną ofertę
            </p>
            <a
                href="/contact"
                className="inline-block bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Kontakt
            </a>
          </div>
        </section>
      </div>
  );
};

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Dom jednorodzinny - Warszawa",
      category: "Instalacja CO + pompa ciepła",
      description: "Kompleksowa instalacja centralnego ogrzewania z pompą ciepła powietrze-woda oraz ogrzewaniem podłogowym w domu o powierzchni 180m².",
      imageSrc: "/images/projects/0002.webp",
    },
    {
      id: 1,
      title: "Budynek biurowy - Kraków",
      category: "Klimatyzacja",
      description: "Montaż systemu klimatyzacji multi-split w trzypiętrowym budynku biurowym, obsługującym 15 pomieszczeń.",
      imageSrc: "/images/projects/0004.webp",
    },
    {
      id: 2,
      title: "Hala produkcyjna - Poznań",
      category: "Instalacja przemysłowa",
      description: "Projekt i wykonanie instalacji grzewczej dla hali o powierzchni 800m² z wykorzystaniem kotła gazowego i systemu wentylacji.",
      imageSrc: "/images/projects/0005.webp",
    },
    {
      id: 3,
      title: "Apartamentowiec - Gdańsk",
      category: "System centralny",
      description: "Modernizacja węzła cieplnego oraz instalacji CO w 40-mieszkaniowym budynku wielorodzinnym.",
      imageSrc: "/images/projects/0006.webp",
    },
    {
      id: 4,
      title: "Restauracja - Wrocław",
      category: "Klimatyzacja + wentylacja",
      description: "Kompleksowy system klimatyzacji i wentylacji dla restauracji wraz z wyciągiem kuchennym i rekuperacją.",
      imageSrc: "/images/projects/0007.webp",
    },
    {
      id: 5,
      title: "Rezydencja - Łódź",
      category: "Instalacja premium",
      description: "Luksusowa instalacja grzewcza z pompą gruntową, ogrzewaniem podłogowym oraz systemem zarządzania klimatem w inteligentnym domu.",
      imageSrc: "/images/projects/0008.webp",
    }
  ];

  return (
      <div className="bg-white">
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Nasze realizacje</h1>
            <p className="text-xl text-gray-300">Wybrane projekty z naszego portfolio</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                  <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="w-full overflow-hidden">
                      <Image
                          src={project.imageSrc}
                          alt={project.title}
                          width={400}
                          height={384}
                          className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-sm text-orange-500 font-semibold mb-2">
                        {project.category}
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-slate-900">
                        {project.title}
                      </h3>
                      <p className="text-gray-600">
                        {project.description}
                      </p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
              Opinie klientów
            </h2>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-slate-200">
                <div className="flex items-center mb-4">
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Profesjonalna obsługa od początku do końca. Instalacja pompy ciepła przebiegła sprawnie, a efekty przewyższyły nasze oczekiwania. Rachunki za ogrzewanie spadły o połowę!
                </p>
                <p className="text-sm text-gray-500">- Małgorzata K., Warszawa</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200">
                <div className="flex items-center mb-4">
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Szukaliśmy firmy do montażu klimatyzacji w naszym biurze. Zespół HeatingSystems wykonał swoją pracę perfekcyjnie - szybko, czysto i w uzgodnionym terminie. Polecam!
                </p>
                <p className="text-sm text-gray-500">- Piotr M., Kraków</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200">
                <div className="flex items-center mb-4">
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Modernizacja systemu grzewczego w naszym starym domu była wyzwaniem. Firma zaproponowała optymalne rozwiązanie i wykonała wszystko zgodnie z planem. Bardzo kompetentni fachowcy.
                </p>
                <p className="text-sm text-gray-500">- Jan Z., Poznań</p>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
};

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: '',
      email: '',
      message: ''
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Imię jest wymagane';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email jest wymagany';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Wprowadź poprawny adres email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Wiadomość jest wymagana';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Wiadomość musi mieć co najmniej 10 znaków';
    }

    if (newErrors.name || newErrors.email || newErrors.message) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
      <div className="bg-white">
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Kontakt</h1>
            <p className="text-xl text-gray-300">Skontaktuj się z nami</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-slate-900">Wyślij wiadomość</h2>

                {submitted && (
                    <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
                      Dziękujemy za wiadomość! Skontaktujemy się wkrótce.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Imię i nazwisko
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                        placeholder="Jan Kowalski"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                        placeholder="jan@example.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Wiadomość
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className={`w-full px-4 py-3 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                        placeholder="Opisz swoje zapytanie..."
                    />
                    {errors.message && (
                        <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Wyślij wiadomość
                  </button>
                </form>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-6 text-slate-900">Dane kontaktowe</h2>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-slate-900">Telefon</h3>
                      <p className="text-gray-600">+48 123 456 789</p>
                      <p className="text-gray-600">+48 987 654 321</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-slate-900">Email</h3>
                      <p className="text-gray-600">kontakt@heatingsystems.pl</p>
                      <p className="text-gray-600">biuro@heatingsystems.pl</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-slate-900">Adres</h3>
                      <p className="text-gray-600">ul. Przykładowa 123</p>
                      <p className="text-gray-600">00-001 Warszawa</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-slate-900">Godziny pracy</h3>
                      <p className="text-gray-600">Pon - Pt: 8:00 - 18:00</p>
                      <p className="text-gray-600">Sobota: 9:00 - 14:00</p>
                      <p className="text-gray-600">Niedziela: Nieczynne</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="text-lg font-semibold mb-3 text-slate-900">Pogotowie 24/7</h3>
                  <p className="text-gray-600 mb-2">
                    W przypadku awarii dostępny jest nasz serwis całodobowy
                  </p>
                  <p className="text-orange-500 font-semibold text-lg">
                    +48 500 600 700
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  React.useEffect(() => {
    const path = window.location.pathname;
    if (path === '/about') setCurrentPage('about');
    else if (path === '/services') setCurrentPage('services');
    else if (path === '/projects') setCurrentPage('projects');
    else if (path === '/contact') setCurrentPage('contact');
    else setCurrentPage('home');

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');

      if (link && link.href) {
        const url = new URL(link.href);
        if (url.origin === window.location.origin) {
          e.preventDefault();
          window.history.pushState({}, '', url.pathname);

          if (url.pathname === '/about') setCurrentPage('about');
          else if (url.pathname === '/services') setCurrentPage('services');
          else if (url.pathname === '/projects') setCurrentPage('projects');
          else if (url.pathname === '/contact') setCurrentPage('contact');
          else setCurrentPage('home');

          window.scrollTo(0, 0);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
      </div>
  );
};

export default App;