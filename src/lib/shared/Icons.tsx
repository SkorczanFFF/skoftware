import React from 'react';
import {
  AiFillCar,
  AiFillCompass,
  AiFillFilePdf,
  AiFillMail,
  AiFillPrinter,
  AiOutlineDownload,
  AiOutlineGlobal,
} from 'react-icons/ai';
import {
  BsClaude,
  BsCursor,
  BsCursorFill,
  BsGithub,
  BsGlobe2,
  BsLinkedin,
} from 'react-icons/bs';
import { DiMongodb, DiPhotoshop, DiPhp } from 'react-icons/di';
import { FaAws, FaDatabase, FaGitAlt } from 'react-icons/fa6';
import { GiAmphora, GiGuitarBassHead } from 'react-icons/gi';
import { GrMysql } from 'react-icons/gr';
import { HiChip, HiMusicNote } from 'react-icons/hi';
import {
  HiCubeTransparent,
  HiDevicePhoneMobile,
  HiDocumentText,
  HiMapPin,
  HiOutlineCodeBracket,
  HiOutlineLanguage,
  HiOutlineMapPin,
  HiOutlineReceiptPercent,
  HiOutlineTag,
  HiOutlineWrenchScrewdriver,
  HiSparkles,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';
import {
  IoCallSharp,
  IoChevronBack,
  IoChevronForward,
  IoClose,
  IoLogoDocker,
  IoLogoReact,
} from 'react-icons/io5';
import { LiaCookieBiteSolid } from 'react-icons/lia';
import {
  SiAutodesk,
  SiBitbucket,
  SiChromewebstore,
  SiFigma,
  SiFirebase,
  SiGithubactions,
  SiGitlab,
  SiGreensock,
  SiHono,
  SiJavascript,
  SiJest,
  SiJetpackcompose,
  SiKotlin,
  SiLaravel,
  SiMantine,
  SiMobx,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPytest,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSanity,
  SiSass,
  SiStorybook,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiZod,
} from 'react-icons/si';
import { TbApi, TbDatabase, TbLambda } from 'react-icons/tb';

export type IconType = React.FC<React.SVGProps<SVGSVGElement>>;

export const GithubIcon = BsGithub as IconType;
export const LinkedinIcon = BsLinkedin as IconType;
export const GlobalIcon = AiOutlineGlobal as IconType;
export const StoreIcon = SiChromewebstore as IconType;
export const DownloadIcon = AiOutlineDownload as IconType;
export const GlobeIcon = BsGlobe2 as IconType;
export const MailIcon = AiFillMail as IconType;
export const CallIcon = IoCallSharp as IconType;
export const ChevronLeftIcon = IoChevronBack as IconType;
export const ChevronRightIcon = IoChevronForward as IconType;
export const CloseIcon = IoClose as IconType;
export const PdfIcon = AiFillFilePdf as IconType;
export const PrintIcon = AiFillPrinter as IconType;

export const PhpIcon = DiPhp as IconType;
export const TypescriptIcon = SiTypescript as IconType;
export const PythonIcon = SiPython as IconType;
export const JavascriptIcon = SiJavascript as IconType;

export const ReactIcon = IoLogoReact as IconType;
export const ReactNativeIcon = SiReact as IconType;
export const NextjsIcon = SiNextdotjs as IconType;
export const ReduxIcon = SiRedux as IconType;
export const LaravelIcon = SiLaravel as IconType;
export const NodejsIcon = SiNodedotjs as IconType;
export const ThreejsIcon = SiThreedotjs as IconType;

export const TailwindIcon = SiTailwindcss as IconType;
export const SassIcon = SiSass as IconType;
export const GsapIcon = SiGreensock as IconType;

export const MysqlIcon = GrMysql as IconType;
export const MongodbIcon = DiMongodb as IconType;
export const FirebaseIcon = SiFirebase as IconType;
export const PostgresqlIcon = SiPostgresql as IconType;

export const SanityIcon = SiSanity as IconType;

export const AutodeskIcon = SiAutodesk as IconType;
export const PhotoshopIcon = DiPhotoshop as IconType;
export const FigmaIcon = SiFigma as IconType;

export const CursorIcon = BsCursorFill as IconType;
export const CursorOverlayIcon = BsCursor as IconType;
export const GitlabIcon = SiGitlab as IconType;
export const BitbucketIcon = SiBitbucket as IconType;
export const ClaudeIcon = BsClaude as IconType;
export const VercelIcon = SiVercel as IconType;
export const DockerIcon = IoLogoDocker as IconType;
export const MobxIcon = SiMobx as IconType;

export const CarIcon = AiFillCar as IconType;
export const CompassIcon = AiFillCompass as IconType;
export const GuitarIcon = GiGuitarBassHead as IconType;
export const ChipIcon = HiChip as IconType;
export const MusicIcon = HiMusicNote as IconType;
export const PotteryIcon = GiAmphora as IconType;
export const CookieIcon = LiaCookieBiteSolid as IconType;
export const GitIcon = FaGitAlt as IconType;

export const SparklesIcon = HiSparkles as IconType;
export const CubeIcon = HiCubeTransparent as IconType;
export const PhoneIcon = HiDevicePhoneMobile as IconType;
export const WrenchIcon = HiWrenchScrewdriver as IconType;

export const ArticleIcon = HiDocumentText as IconType;

export const ViteIcon = SiVite as IconType;
export const VitestIcon = SiVitest as IconType;
export const KotlinIcon = SiKotlin as IconType;
export const JetpackComposeIcon = SiJetpackcompose as IconType;
export const MantineIcon = SiMantine as IconType;
/** TanStack has no mark of its own in simple-icons; Query's stands for the family. */
export const TanstackIcon = SiReactquery as IconType;
export const PytestIcon = SiPytest as IconType;

export const LocationIcon = HiMapPin as IconType;

/** Outline marks for the FAQ tiles. */
export const TagIcon = HiOutlineTag as IconType;
export const ReceiptIcon = HiOutlineReceiptPercent as IconType;
export const MapPinOutlineIcon = HiOutlineMapPin as IconType;
export const CodeBracketIcon = HiOutlineCodeBracket as IconType;
export const WrenchOutlineIcon = HiOutlineWrenchScrewdriver as IconType;
export const LanguageIcon = HiOutlineLanguage as IconType;

export const JestIcon = SiJest as IconType;
export const GithubActionsIcon = SiGithubactions as IconType;

/** Generic marks for skills with no vendor logo. */
export const SqlIcon = FaDatabase as IconType;
export const AwsIcon = FaAws as IconType;
export const LambdaIcon = TbLambda as IconType;
export const DynamodbIcon = TbDatabase as IconType;
export const HonoIcon = SiHono as IconType;
export const ZodIcon = SiZod as IconType;
export const OpencvIcon = SiOpencv as IconType;
export const RestApiIcon = TbApi as IconType;
export const StorybookIcon = SiStorybook as IconType;
