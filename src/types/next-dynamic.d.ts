declare module 'next/dynamic' {
  export type ComponentModule<P = {}> = {
    default: import('react').ComponentType<P>;
  };

  export type LoaderComponent<P = {}> = Promise<import('react').ComponentType<P> | ComponentModule<P>>;

  export type Loader<P = {}> = () => LoaderComponent<P>;

  export type DynamicOptionsLoadingProps = {
    error?: Error | null;
    isLoading?: boolean;
    pastDelay?: boolean;
    retry?: () => void;
    timedOut?: boolean;
  };

  export type DynamicOptions<P = {}> = {
    loader?: Loader<P>;
    loading?: (props: DynamicOptionsLoadingProps) => import('react').ReactNode;
    ssr?: boolean;
    loadableGenerated?: {
      webpack?: () => any;
      modules?: string[];
    };
  };

  export default function dynamic<P = {}>(
    dynamicOptions: Loader<P> | DynamicOptions<P>,
    options?: DynamicOptions<P>
  ): import('react').ComponentType<P>;
}
