import React, { useState } from "react"
import { Modal, IconButton, Box, Backdrop, Typography } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import FullscreenIcon from "@mui/icons-material/Fullscreen"
import { Building2, CalendarDays, Clock, ExternalLink, BookOpen, Hash, Sparkles } from "lucide-react"

const formatDate = (value) => {
	if (!value) return null
	const [y, m, d] = value.split("-").map(Number)
	return new Date(y, m - 1, d).toLocaleDateString("pt-BR", { month: "short", year: "numeric" })
}

const InfoItem = ({ icon: Icon, label, value, wide = false }) =>
	value ? (
		<div
			title={value}
			className={`flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 min-w-0 ${wide ? "col-span-2" : ""}`}>
			<div className="hidden sm:block flex-none p-2 rounded-lg bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/20">
				<Icon className="w-4 h-4 text-purple-300" />
			</div>
			<div className="min-w-0">
				<p className="text-[11px] uppercase tracking-wider text-gray-500">{label}</p>
				<p className="text-sm text-gray-200 truncate">{value}</p>
			</div>
		</div>
	) : null

const CertificateDetails = ({ certificate }) => {
	const { Title, Issuer, IssuedAt, Hours, Description, Skills, Topics, CredentialId, CredentialUrl } = certificate

	return (
		<div className="flex flex-col gap-5 p-5 sm:p-7 text-left">
			<div>
				{Issuer && (
					<span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-[#6366f1]/15 text-purple-300 border border-[#6366f1]/30">
						<Sparkles className="w-3 h-3" /> {Issuer}
					</span>
				)}
				<h3 className="mt-3 text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent leading-snug">
					{Title}
				</h3>
			</div>

			<div className="grid grid-cols-2 gap-2.5">
				<InfoItem icon={Building2} label="Instituição" value={Issuer} />
				<InfoItem icon={CalendarDays} label="Conclusão" value={formatDate(IssuedAt)} />
				<InfoItem icon={Clock} label="Duração" value={Hours ? `${Hours} horas` : null} />
				<InfoItem icon={Hash} label="Código" value={CredentialId} wide />
			</div>

			{Description && <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{Description}</p>}

			{Topics?.length > 0 && (
				<div>
					<h4 className="flex items-center gap-2 text-sm font-semibold text-gray-200 mb-2.5">
						<BookOpen className="w-4 h-4 text-purple-300" /> O que estudei
					</h4>
					<ol className="space-y-1.5">
						{Topics.map((topic, i) => (
							<li key={topic} className="flex items-start gap-3 text-sm text-gray-400">
								<span className="flex-none w-6 h-6 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300 flex items-center justify-center">
									{i + 1}
								</span>
								<span className="pt-0.5">{topic}</span>
							</li>
						))}
					</ol>
				</div>
			)}

			{Skills?.length > 0 && (
				<div className="flex flex-wrap gap-2">
					{Skills.map((skill) => (
						<span key={skill} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300">
							{skill}
						</span>
					))}
				</div>
			)}

			{CredentialUrl && (
				<a
					href={CredentialUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-sm font-medium transition-transform duration-300 hover:scale-[1.02]">
					Validar credencial <ExternalLink className="w-4 h-4" />
				</a>
			)}
		</div>
	)
}

const Certificate = ({ ImgSertif, certificate = {} }) => {
	const [open, setOpen] = useState(false)
	const hasDetails = Boolean(certificate.Title)

	const handleOpen = () => setOpen(true)
	const handleClose = () => setOpen(false)

	return (
		<Box component="div" sx={{ width: "100%" }}>
			{/* Thumbnail Container */}
			<Box
				sx={{
					position: "relative",
					overflow: "hidden",
					borderRadius: 2,
					boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
					transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
					"&:hover": {
						transform: "translateY(-5px)",
						boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
						"& .overlay": { opacity: 1 },
						"& .hover-content": { transform: "translate(-50%, -50%)", opacity: 1 },
						"& .certificate-image": { filter: "contrast(1.05) brightness(1) saturate(1.1)" },
					},
				}}>
				<Box
					sx={{
						position: "relative",
						"&::before": {
							content: '""',
							position: "absolute",
							inset: 0,
							backgroundColor: "rgba(0, 0, 0, 0.1)",
							zIndex: 1,
						},
					}}>
					<img
						className="certificate-image"
						src={ImgSertif}
						loading="lazy"
						decoding="async"
						alt={certificate.Title || "Certificado"}
						style={{
							width: "100%",
							height: "auto",
							display: "block",
							objectFit: "cover",
							filter: "contrast(1.10) brightness(0.9) saturate(1.1)",
							transition: "filter 0.3s ease",
						}}
						onClick={handleOpen}
					/>
				</Box>

				{/* Hover Overlay */}
				<Box
					className="overlay"
					sx={{ position: "absolute", inset: 0, opacity: 0, transition: "all 0.3s ease", cursor: "pointer", zIndex: 2 }}
					onClick={handleOpen}>
					<Box
						className="hover-content"
						sx={{
							position: "absolute",
							top: "50%",
							left: "50%",
							transform: "translate(-50%, -60%)",
							opacity: 0,
							transition: "all 0.4s ease",
							textAlign: "center",
							width: "100%",
							color: "white",
						}}>
						<FullscreenIcon sx={{ fontSize: 40, mb: 1, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }} />
						<Typography variant="h6" sx={{ fontWeight: 600, textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>
							{hasDetails ? "Ver detalhes" : "Visualizar Certificado"}
						</Typography>
					</Box>
				</Box>
			</Box>

			{/* Modal */}
			<Modal
				open={open}
				onClose={handleClose}
				aria-label={certificate.Title || "Certificado"}
				BackdropComponent={Backdrop}
				BackdropProps={{
					timeout: 300,
					sx: { backgroundColor: "rgba(0, 0, 0, 0.9)", backdropFilter: "blur(5px)" },
				}}
				sx={{ display: "flex", alignItems: "center", justifyContent: "center", m: 0, p: 0 }}>
				<Box
					sx={{
						position: "relative",
						outline: "none",
						...(hasDetails
							? { width: "min(1100px, 94vw)", maxHeight: "92vh" }
							: { width: "auto", maxWidth: "90vw", maxHeight: "90vh" }),
					}}>
					<IconButton
						onClick={handleClose}
						aria-label="Fechar"
						sx={{
							position: "absolute",
							right: 12,
							top: 12,
							color: "white",
							bgcolor: "rgba(0,0,0,0.6)",
							zIndex: 2,
							padding: 1,
							"&:hover": { bgcolor: "rgba(0,0,0,0.8)", transform: "scale(1.1)" },
						}}
						size="large">
						<CloseIcon sx={{ fontSize: 24 }} />
					</IconButton>

					{hasDetails ? (
						<div className="flex flex-col md:flex-row max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a1a]/95 shadow-[0_0_60px_rgba(99,102,241,0.25)]">
							<div className="md:w-[58%] flex-none flex items-center justify-center bg-black/40 p-3 sm:p-5">
								<a href={ImgSertif} target="_blank" rel="noopener noreferrer" title="Abrir imagem em tamanho real">
									<img
										src={ImgSertif}
										alt={certificate.Title}
										className="w-full h-auto max-h-[40vh] md:max-h-[84vh] object-contain rounded-lg"
									/>
								</a>
							</div>
							<div className="md:w-[42%] md:overflow-y-auto">
								<CertificateDetails certificate={certificate} />
							</div>
						</div>
					) : (
						<img
							src={ImgSertif}
							alt="Certificado"
							style={{ display: "block", maxWidth: "100%", maxHeight: "90vh", margin: "0 auto", objectFit: "contain" }}
						/>
					)}
				</Box>
			</Modal>
		</Box>
	)
}

export default Certificate
