import imageLadaPng from "../assets/logos/lada.png";
import imageToyotaLogoPng from "../assets/logos/toyota-logo.png";
import imageBmwLogoPng from "../assets/logos/bmw-logo.png";
import imageMazdaLogoPng from "../assets/logos/mazda-logo.png";
import imageKiaLogoPng from "../assets/logos/kia-logo.png";
import imageHyundaiLogoPng from "../assets/logos/hyundai-logo.png";
import imageVolkswagenLogoPng from "../assets/logos/volkswagen-logo.png";
import imageMercedesBenzLogoPng from "../assets/logos/mercedes-benz-logo.png";
import imageChevroletLogoPng from "../assets/logos/chevrolet-logo.png";
import imageFordLogoPng from "../assets/logos/ford-logo.png";
import imageHondaLogoPng from "../assets/logos/honda-logo.png";
import imageNissanLogoPng from "../assets/logos/nissan-logo.png";
import imageBrakePadsWebp from "../assets/categories/brake-pads.webp";
import imageMaintenancePartsWebp from "../assets/categories/maintenance-parts.webp";
import imageBrakeDiscsWebp from "../assets/categories/brake-discs.webp";
import imageSuspensionWebp from "../assets/categories/suspension.webp";
import imageSteeringWebp from "../assets/categories/steering.webp";
import imageEngineWebp from "../assets/categories/engine.webp";
import imageElectricsWebp from "../assets/categories/electrics.webp";
import imageBodyPartsWebp from "../assets/categories/body-parts.webp";
import { withBase } from "../utils/paths";

export const faq = [
  {
    question: "Что нужно для подбора запчасти?",
    answer:
      "Сообщите марку, модель и год выпуска автомобиля, а также какую деталь ищете. Если есть VIN или артикул запчасти, отправьте их — это поможет точнее определить нужную деталь.",
  },
  {
    question: "Можно ли подобрать запчасть без VIN?",
    answer:
      "Начать подбор можно с данных об автомобиле и описания детали. Для проверки совместимости могут понадобиться дополнительные сведения: двигатель, комплектация, артикул или фото старой запчасти.",
  },
  {
    question: "Как узнать цену и наличие?",
    answer:
      "Позвоните нам или напишите в MAX. Уточним цену и наличие у поставщиков по вашему запросу.",
  },
  {
    question: "Можно ли подобрать аналог оригинальной запчасти?",
    answer:
      "Да, подберём качественные аналоги и проверим, подходят ли они вашему автомобилю.",
  },
  {
    question: "Как узнать срок поставки?",
    answer:
      "Срок уточняется у поставщика для конкретной запчасти. Сообщим его вместе с информацией о цене и наличии.",
  },
  {
    question: "Куда отправить VIN, артикул или фото детали?",
    answer:
      "Напишите нам в MAX и приложите данные автомобиля или фотографии. Если удобнее обсудить запрос голосом — позвоните.",
  },
];

export const brands = [
  {
    name: "Lada",
    image: imageLadaPng,
  },
  {
    name: "Toyota",
    image: imageToyotaLogoPng,
  },
  {
    name: "BMW",
    image: imageBmwLogoPng,
  },
  {
    name: "Mazda",
    image: imageMazdaLogoPng,
  },
  {
    name: "Kia",
    image: imageKiaLogoPng,
  },
  {
    name: "Hyundai",
    image: imageHyundaiLogoPng,
  },
  {
    name: "Volkswagen",
    image: imageVolkswagenLogoPng,
  },
  {
    name: "Mercedes-Benz",
    image: imageMercedesBenzLogoPng,
  },
  {
    name: "Chevrolet",
    image: imageChevroletLogoPng,
  },
  {
    name: "Ford",
    image: imageFordLogoPng,
  },
  {
    name: "Honda",
    image: imageHondaLogoPng,
  },
  {
    name: "Nissan",
    image: imageNissanLogoPng,
  },
];
export const categories = [
  {
    name: "Тормозные колодки",
    image: imageBrakePadsWebp,
  },
  {
    name: "Запчасти для ТО",
    image: imageMaintenancePartsWebp,
  },
  {
    name: "Тормозные диски",
    image: imageBrakeDiscsWebp,
  },
  {
    name: "Подвеска",
    image: imageSuspensionWebp,
  },
  {
    name: "Рулевое управление",
    image: imageSteeringWebp,
  },
  {
    name: "Двигатель",
    image: imageEngineWebp,
  },
  {
    name: "Электрика",
    image: imageElectricsWebp,
  },
  {
    name: "Кузовные",
    image: imageBodyPartsWebp,
  },
];
export const benefits = [
  {
    title: "Ищем по каталогам поставщиков",
    description:
      "Проверяем доступные предложения в разных каталогах, чтобы найти подходящую деталь.",
    icon: withBase("/assets/icons/search.svg"),
  },
  {
    title: "Сравниваем цены",
    description:
      "Сопоставляем доступные варианты по стоимости и времени получения, чтобы вы могли выбрать подходящий.",
    icon: null,
  },
  {
    title: "Проверяем совместимость по VIN",
    description:
      "Уточняем данные автомобиля и проверяем, подходит ли запчасть, прежде чем согласовать заказ.",
    icon: withBase("/assets/icons/check-circle.svg"),
  },
];
export const steps = [
  {
    title: "Расскажите, какая запчасть нужна",
    description:
      "Позвоните или напишите в MAX. Сообщите, какая деталь нужна, и пришлите VIN автомобиля.",
  },
  {
    title: "Подберём и сравним варианты",
    description:
      "Проверим, подходит ли деталь к вашему автомобилю. Сравним цены и сроки у поставщиков, поможем выбрать.",
  },
  {
    title: "Подтвердите заказ",
    description:
      "Сообщим цену и срок поставки. Закажем деталь после вашего подтверждения.",
  },
  {
    title: "Оплата",
    description:
      "Расскажем, как и когда оплатить заказ. Когда деталь придёт, её можно забрать в нашем пункте самовывоза. При заказе от 1000 ₽ доставим бесплатно по Воронежу.",
  },
];
