import Head from "next/head";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Download, Users } from "lucide-react";
import { scenarios } from "@/lib/uczta-scenariusze";

type Scenario = typeof scenarios[number];
const base = "/biblioterapia/scenariusze/";
const book = "https://albus.poznan.pl/sklep/1541_miedzy-sytoscia-a-wiecznoscia";

export function UcztaScenario({ scenario }: { scenario: Scenario }) {
  const url = "https://biblioterapia.org" + base + scenario.slug;
  return (
    <Layout>
      <SEO title={scenario.title + " – scenariusz biblioterapeutyczny"} description={scenario.description} url={url} />
      <Head><link rel="canonical" href={url} /></Head>
      <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-10 md:py-16">
        <Link href="/biblioterapia/narzedziownik" className="inline-flex items-center gap-2 text-primary font-medium mb-6"><ArrowLeft className="h-4 w-4" /> Wszystkie scenariusze</Link>
        <div className="rounded-2xl bg-gradient-to-br from-amber-700 to-rose-800 text-white p-6 sm:p-10">
          <p className="text-xs uppercase font-semibold tracking-wider mb-3">Uczta dla duszy · {scenario.tag}</p>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl leading-tight mb-5">{scenario.title}</h1>
          <p className="text-lg leading-relaxed mb-6">{scenario.description}</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2"><Clock className="w-5 h-5" /> 45 min</span>
            <span className="flex items-center gap-2"><Users className="w-5 h-5" /> 9–12 lat</span>
            <span className="flex items-center gap-2"><BookOpen className="w-5 h-5" /> zajęcia grupowe</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 my-6">
          <a href={"/pdf/" + scenario.pdf} download className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-5 py-3 font-semibold"><Download className="w-5 h-5" />{scenario.label}</a>
          <a href={book} className="inline-flex items-center gap-2 border border-primary text-primary rounded-lg px-5 py-3 font-semibold"><BookOpen className="w-5 h-5" />Zobacz książkę w Albusie</a>
        </div>
        <p className="text-muted-foreground mb-8">Na podstawie książki „Między sytością a wiecznością”, tekst: Katarzyna Jackowska-Enemuo, ilustracje: Nika Jaworowska-Duchlińska, Wydawnictwo Albus, ISBN 978-83-67085-36-6.</p>
        <section className="rounded-xl border bg-card p-6 mb-8">
          <h2 className="font-serif text-2xl font-bold mb-3">Cel spotkania</h2><p>{scenario.goal}</p>
          <h2 className="font-serif text-2xl font-bold mt-6 mb-3">Przygotowanie</h2>
          <p className="mb-3"><strong>Lektura:</strong> {scenario.reading}</p>
          <p><strong>Materiały:</strong> {scenario.materials}</p>
        </section>
        <section className="mb-8">
          <h2 className="font-serif text-3xl font-bold mb-6">Przebieg zajęć krok po kroku</h2>
          <ol className="space-y-4">
            {scenario.steps.map(([time, title, detail]) => <li key={time} className="p-5 rounded-xl border bg-card"><p className="text-sm text-primary font-semibold">{time}</p><h3 className="text-xl font-semibold mt-1 mb-2">{title}</h3><p className="leading-relaxed">{detail}</p></li>)}
          </ol>
        </section>
        <section className="bg-muted rounded-xl p-6 mb-8">
          <h2 className="font-serif text-2xl font-bold mb-3">Wskazówki dla prowadzących</h2>
          <p className="leading-relaxed">Zajęcia są dobrowolne i nie wymagają gotowania, jedzenia ani ujawniania osobistych doświadczeń. Dziecko może mówić, rysować, wskazywać, słuchać lub zrobić przerwę. Dawne wierzenia omawiamy jako element kultury i baśni, nie jako porady zdrowotne. Pełny przebieg oraz kartę pracy znajdziesz w PDF.</p>
        </section>
        <section className="border rounded-xl p-6 mb-10">
          <h2 className="font-serif text-2xl font-bold mb-3">Materiały dla grupy do druku</h2>
          <p className="mb-4">Bezpłatne materiały edukacyjne dla pedagogów, nauczycieli, bibliotekarzy i innych dorosłych pracujących z dziećmi. Zawierają szczegółowe wskazówki i arkusze dla uczestników.</p>
          <a href={"/pdf/" + scenario.pdf} download className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-5 py-3 font-semibold"><Download className="w-5 h-5" />{scenario.label}</a>
        </section>
        <h2 className="font-serif text-2xl font-bold mb-4">Pozostałe scenariusze z książki</h2>
        <div className="grid gap-3 sm:grid-cols-2">{scenarios.filter(item => item.slug !== scenario.slug).map(item => <Link key={item.slug} href={base + item.slug} className="flex justify-between gap-3 p-4 border rounded-xl hover:text-primary font-semibold">{item.title}<ArrowRight className="w-5 h-5 shrink-0" /></Link>)}</div>
      </article>
    </Layout>
  );
}
