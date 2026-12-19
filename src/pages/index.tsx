import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const repository = 'https://github.com/nonsible/nonsible';

export default function Home(): ReactNode {
  return (
    <Layout description="Nonsible ejecuta tareas YAML en servidores Linux por SSH.">
      <main>
        <header className={styles.heroBanner}>
          <div className="container">
            <Heading as="h1" className={styles.title}>Nonsible</Heading>
            <p className={styles.summary}>Automatiza tareas en servidores Linux por SSH.</p>
            <p className={styles.description}>
              Define tus equipos y tareas en YAML y ejecútalos desde Linux,
              macOS o Windows con una CLI de código abierto escrita en Rust.
            </p>
            <nav aria-label="Guías de inicio" className={styles.buttons}>
              <Link className="button button--primary button--lg"
                href={repository + '/blob/main/README.md#inicio-r%C3%A1pido'}>
                Inicio rápido en español
              </Link>
              <Link className="button button--secondary button--outline button--lg"
                href={repository + '/blob/main/README.md#quick-start'} lang="en">
                Quick start in English
              </Link>
            </nav>
          </div>
        </header>
        <section className={styles.downloads} aria-labelledby="downloads">
          <Heading as="h2" id="downloads">Descargas</Heading>
          <p>Binarios para Linux x64, macOS Apple Silicon e Intel, y Windows x64.</p>
          <Link className="button button--primary" href={repository + '/releases/latest'}>
            Descargar la última versión
          </Link>
          <p className={styles.projectLinks}>
            <Link href={repository}>Código fuente</Link>
            <Link href={repository + '/issues'}>Reportar un problema</Link>
          </p>
        </section>
      </main>
    </Layout>
  );
}
