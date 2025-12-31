const Alerta = ({ alerta }) => {
	return (
    <div
			className={`${
				alerta.error
					? "from-red-600 to-red-400 text-white/80"
					: "from-green-700 to-green-600 text-white/80"
			} bg-linear-to-br rounded px-5 py-2 text-center text-balance text-2xl`}
    >
			{alerta.msg}
		</div>
	);
};
export default Alerta;
