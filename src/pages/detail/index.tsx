import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { API_KEY } from '../../api_key';
import type { CoinProps } from '../home';
import styles from './detail.module.css';

interface ResponseData {
  data: CoinProps;
}
interface ErrorData {
  error: string;
}
type DataProps = ResponseData | ErrorData;
export function Detail() {
  const { cripto } = useParams();
  const [criptoDetails, setCriptoDetails] = useState<CoinProps>();
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    async function renderCriptoDetail() {
      try {
        const response = await fetch(
          `https://rest.coincap.io/v3/assets/${cripto}?apiKey=${API_KEY}`,
        );
        const json: DataProps = await response.json();
        if ('error' in json) {
          throw new Error(json.error);
        }
        const coindData = json.data;
        const price = Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        });

        const priceCompact = Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
        });

        const resultData = {
          ...coindData,
          formatedPrice: price.format(Number(coindData.priceUsd)),
          formatedMarket: priceCompact.format(Number(coindData.marketCapUsd)),
          formatedVolume: priceCompact.format(Number(coindData.volumeUsd24Hr)),
        };
        setCriptoDetails(resultData);
      } catch (err) {
        navigate('/');
        console.log(err);
      }
    }
    renderCriptoDetail();

    return () => controller.abort();
  }, [cripto, navigate]);

  if (!criptoDetails) {
    return (
      <div className={styles.container}>
        <h4 className={styles.center}>Carregando detalhes da moeda</h4>
      </div>
    );
  }
  return (
    <div className={styles.container}>
      <h2 className={styles.center}>{criptoDetails?.name}</h2>
      <h2 className={styles.center}>{criptoDetails?.symbol}</h2>
      <section className={styles.content}>
        <img
          src={`https://assets.coincap.io/assets/icons/${criptoDetails.symbol.toLowerCase()}@2x.png`}
          alt="Logomarca da moeda cripto"
          className={styles.logo}
        />
        <h3>
          {criptoDetails?.name} | {criptoDetails?.symbol}
        </h3>
        <p>
          <strong>Preço: </strong>
          {criptoDetails?.formatedPrice}
        </p>
        <p>
          <strong>Valor de mercado: </strong>
          {criptoDetails?.formatedMarket}
        </p>
        <p>
          <strong>Volume: </strong>
          {criptoDetails?.formatedVolume}
        </p>
        <p>
          <strong>Variação em 24h: </strong>
          <span
            className={
              Number(criptoDetails.changePercent24Hr) > 0
                ? styles.profit
                : styles.loss
            }
          >
            {Number(criptoDetails?.changePercent24Hr).toFixed(3)}
          </span>
        </p>
      </section>
    </div>
  );
}
