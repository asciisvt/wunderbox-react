export default function About() {
    return (
        <div id="about"
            className="text-parchment-100 font-nunito mx-8 my-6 flex flex-col gap-4 relative">
            <div className="text-rosy-copper-500 bg-parchment-100 absolute -top-4 -right-2 flex w-fit rotate-6 items-center px-6 py-4 text-4xl font-bold tracking-wider shadow-[10px_10px_0_var(--color-onyx-900)]">
                <h1 className="text-rosy-copper-500 text-4xl font-bold tracking-wider">
                    About Us
                </h1>
            </div>
            <p>
                Welcome to our project! We are dedicated to creating immersive and engaging experiences for our users. Our team is passionate about game development and strives to deliver high-quality content that captivates and entertains.
            </p>
        </div>
    )
}