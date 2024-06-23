import { Helmet } from "react-helmet"

const NotFound = () => {
  return (
    <div>
      <Helmet>
        <title>Not Found !</title>
        </Helmet>
        <h1 className="pb-4 text-4xl font-thin tracking-tight lg:mt-16 lg:text-6xl glitch" data-text="404">404 !</h1>
        <p className="pb-4 tracking-tight lg:mt-16 lg:text-2xl glitch" data-text="I think you have come to the wrong place.">
        I think you have come to the wrong place.
        </p>
    </div>
  )
}

export default NotFound
