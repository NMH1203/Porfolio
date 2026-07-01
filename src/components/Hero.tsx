import { StaggeredGrid, type BentoItem } from './ui/staggered-grid';
import { FaFacebook, FaDiscord, FaGithub, FaLinkedin } from 'react-icons/fa';

const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'facebook',
    title: 'Facebook',
    subtitle: 'Connect',
    description: 'Personal social updates and community networking.',
    icon: <FaFacebook className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBNOwfiEFgVcXAAFe1waq1IfjmMERXWm5BaUaeQPz_2JjI9gjImu7H5BOwak8uza8k3qlwRw8yk23dGXdyswE9CHNLeTTnIoXHTfOICxBeQJs_2SYq_l9aU2ieLHE8DG9xt5IsqL1jns3qzhvg3M3b5xFOPQJRKfuU2ry6flObq3e6OYrBZhAPw4VnmLCAI-SXTTEvyuCKvdsm1T_lf8oNUGe2x9BU_BgVrLBKggHceAGNYrLso-kNGw',
    href: 'https://facebook.com',
  },
  {
    id: 'discord',
    title: 'Discord',
    subtitle: 'Community',
    description: 'Join my Discord server to chat, game, and collaborate.',
    icon: <FaDiscord className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsswv4-x6-bZRyfeo6fzYASAAde4kj34kBg6qf7Ijl8GHvf7MlzUM3ayXp8v_czwxBq7gsxII2Gei9kZPnCKmAS6iZMqPYx3XcVVj-6EoPPk9qqa3KC3z7tMXVXJjrL1h_JnhY37tm12yhymsWgN0uBS8_u1Ca1qwFkASfsBR6OoDj5dnr3SUxf6Sr94gJvTGQbvI4_7nkW4kS8R_MaBI0UqAvA7uFQN3wAf3k63iSAuo3n38ljKKHGw',
    href: 'https://discord.com',
  },
  {
    id: 'github',
    title: 'GitHub',
    subtitle: 'Code',
    description: 'Explore my open-source projects, contributions, and repositories.',
    icon: <FaGithub className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfZU7IitkVbPmRqlwX3UjLkbIvZh8BAHA7uJRtGytJJvpmQx8wCStmvpBsHBq1jbQjL8TroeKSLZdgL7U1m5gP8vOmp9fqKdY97rOoZuFG91boG6qX9vB76TqzqBzWufoTcfnqXyCwZLZcSvRFYi7y3kORBw31hCFz0PuONuhC4dAkukMw1KabHuDnrqwd_Xv7LbAFOeXuiUbNSH7-ntYyhStbhQtRJs2U1wIlqhJyI3L0pqjVSCjQmw',
    href: 'https://github.com',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    subtitle: 'Professional',
    description: 'Connect with me professionally for career opportunities.',
    icon: <FaLinkedin className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc6vLJFvFtuW68WODHW3PrzRWldEMrr08bdbAirm-5gS_ZUq6b942rh5ge4vamneeZBzk7k_SIer79S1z-7IBWBqd0JJtjZiFHMM2mmaM06BQHhMTNJxRabMkrZ81lpFdefCuiqFA2ZXawt2tIWObK1pHgeya2BbkwtTQdgGk-dxUhPcAJOEgnnheBbKCGKRSk71cI4BfhiypUN3RDsCzch-D2XMNySUiCf01J4UfoEa4Mc__BgmGhmA',
    href: 'https://linkedin.com',
  },
];

const IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAvrsYxPkxbWe8r57hf4uMGEQAPluSW5JwaR5TYHVH44MLvOkmwgoMypl4KNd1VKNExnO9HlL53ky4dLV79PQwgouXjC4bx9XPT-ftoTFbLpSyuImERN0jd1aoTEQcjRM6MxBimPV6kiLIVoLl0HG_1ps6vXC8PA1XsYr5urhEoQ4wdyx9WFu4E4_VYSm67KwWExkNIGSutGK1aN6iP6cajZBPZjnwxVbluvOY1V4wvHfWzc-q_sSRRPw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAx2nT8IMqS_vfODxDSzqIeqHlxJYM3xj50F6Tcywry-3eaRwlfOwv7L5C1nGoXqshZ-KhzFNom-OE-rI3IPXtHBBRITTEYlrpsGLTFmTSu2jKbtjyGn5cYalkUAJ-6DCM5_BPKieOYWKMZyzx0KHhCV5CeiZ0IcoWSQG2pxbnl7VKtyyx33vmEm0dT7tjx6dbXJXNY7mZhnKXH4Qfy3dPhBbxGvItiIQDxtThbYd1NaaaiuQrP9TaasA',
  ...BENTO_ITEMS.map((item) => item.image || ''),
];

export default function Hero() {
  return (
    <header className="relative w-full">
      <StaggeredGrid
        images={IMAGES}
        bentoItems={BENTO_ITEMS}
        centerText="NMH"
      />
    </header>
  );
}
