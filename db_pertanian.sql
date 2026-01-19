-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 19, 2026 at 11:03 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_pertanian`
--

-- --------------------------------------------------------

--
-- Table structure for table `produksi_padi`
--

CREATE TABLE `produksi_padi` (
  `id` int(11) NOT NULL,
  `wilayah_id` int(11) DEFAULT NULL,
  `tahun` int(11) DEFAULT NULL,
  `luas_panen` float DEFAULT NULL,
  `produksi_ton` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `produksi_padi`
--

INSERT INTO `produksi_padi` (`id`, `wilayah_id`, `tahun`, `luas_panen`, `produksi_ton`) VALUES
(1, 1, 2020, 12000, 68000),
(2, 1, 2021, 13000, 72000),
(3, 2, 2020, 15000, 80000),
(4, 2, 2021, 14500, 78000),
(5, 3, 2020, 11000, 60000),
(6, 4, 2021, 14000, 75000);

-- --------------------------------------------------------

--
-- Table structure for table `wilayah`
--

CREATE TABLE `wilayah` (
  `id` int(11) NOT NULL,
  `nama_wilayah` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `wilayah`
--

INSERT INTO `wilayah` (`id`, `nama_wilayah`) VALUES
(1, 'Bandung'),
(2, 'Bogor'),
(3, 'Cirebon'),
(4, 'Garut');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `produksi_padi`
--
ALTER TABLE `produksi_padi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `wilayah_id` (`wilayah_id`);

--
-- Indexes for table `wilayah`
--
ALTER TABLE `wilayah`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `produksi_padi`
--
ALTER TABLE `produksi_padi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `wilayah`
--
ALTER TABLE `wilayah`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `produksi_padi`
--
ALTER TABLE `produksi_padi`
  ADD CONSTRAINT `produksi_padi_ibfk_1` FOREIGN KEY (`wilayah_id`) REFERENCES `wilayah` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
